package cz.krovak.tiskanek;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** Okno s aplikací. Nemá oprávnění k internetu, vše se načítá z assets. */
public class MainActivity extends Activity {
    private WebView web, tiskWeb;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFFDDEBF7);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.addJavascriptInterface(new Most(), "Android");
        setContentView(web);
        // Android 15+ kreslí i pod lištami, obsah proto odsadíme
        if (android.os.Build.VERSION.SDK_INT >= 35) ((View) web.getParent()).setOnApplyWindowInsetsListener((v, w) -> {
            android.graphics.Insets o = w.getInsets(android.view.WindowInsets.Type.displayCutout());
            v.setPadding(o.left, o.top, o.right, o.bottom);
            return android.view.WindowInsets.CONSUMED;
        });
        web.loadUrl("file:///android_asset/index.html");
        celaObrazovka();
    }

    private void celaObrazovka() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean f) {
        super.onWindowFocusChanged(f);
        if (f) celaObrazovka();
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onDestroy() { if (tiskWeb != null) tiskWeb.destroy(); web.destroy(); super.onDestroy(); }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.zpet()", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }

    private static final int EXPORT = 71, IMPORT = 72, LIMIT = 1024 * 1024;
    private String exportData;
    private boolean selecting;

    private void report(final String status, final String data) {
        runOnUiThread(new Runnable() { @Override public void run() {
            if (isFinishing() || isDestroyed()) return;
            selecting = false;
            web.evaluateJavascript("window.vysledekZalohy(" + JSONObject.quote(status)
                    + "," + JSONObject.quote(data).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + ")", null);
        }});
    }

    private void pick(int code, String data) {
        if (selecting || isFinishing() || isDestroyed()) return;
        selecting = true;
        exportData = data;
        Intent intent = new Intent(code == EXPORT ? Intent.ACTION_CREATE_DOCUMENT : Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(code == EXPORT ? "application/json" : "*/*");
        if (code == EXPORT) intent.putExtra(Intent.EXTRA_TITLE, "Tiskanek-" + System.currentTimeMillis() + ".json");
        try {
            startActivityForResult(intent, code);
        } catch (RuntimeException e) {
            exportData = null;
            report("error", "");
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent intent) {
        super.onActivityResult(code, result, intent);
        if (code != EXPORT && code != IMPORT) return;
        final String data = exportData;
        exportData = null;
        final Uri uri = intent == null ? null : intent.getData();
        if (result != RESULT_OK || uri == null) { report("cancel", ""); return; }
        if (!"content".equals(uri.getScheme())) { report("error", ""); return; }
        new Thread(new Runnable() { @Override public void run() {
            try {
                if (code == EXPORT) {
                    if (data == null) throw new IOException();
                    byte[] bytes = data.getBytes(StandardCharsets.UTF_8);
                    if (bytes.length > LIMIT) throw new IOException();
                    try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                        if (out == null) throw new IOException();
                        out.write(bytes);
                    }
                    report("saved", "");
                } else {
                    ByteArrayOutputStream buf = new ByteArrayOutputStream();
                    try (InputStream in = getContentResolver().openInputStream(uri)) {
                        if (in == null) throw new IOException();
                        byte[] block = new byte[8192];
                        int n;
                        while ((n = in.read(block)) != -1) {
                            if (buf.size() + n > LIMIT) throw new IOException();
                            buf.write(block, 0, n);
                        }
                    }
                    report("loaded", StandardCharsets.UTF_8.newDecoder().decode(java.nio.ByteBuffer.wrap(buf.toByteArray())).toString());
                }
            } catch (IOException | RuntimeException e) {
                report("error", "");
            }
        }}).start();
    }

    private class Most {
        @JavascriptInterface public void ulozitZalohu(final String data) {
            runOnUiThread(new Runnable() { @Override public void run() { pick(EXPORT, data); }});
        }
        @JavascriptInterface public void nacistZalohu() {
            runOnUiThread(new Runnable() { @Override public void run() { pick(IMPORT, null); }});
        }

        @JavascriptInterface
        public void tisk(final String html) {
            if (html == null || html.length() > 32000) return;
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    if (isFinishing() || isDestroyed()) return;
                    final PrintManager manager = (PrintManager) getSystemService(PRINT_SERVICE);
                    if (manager == null) return;
                    if (tiskWeb != null) tiskWeb.destroy();
                    tiskWeb = new WebView(MainActivity.this);
                    tiskWeb.getSettings().setAllowFileAccess(false);
                    tiskWeb.getSettings().setAllowContentAccess(false);
                    tiskWeb.getSettings().setBlockNetworkLoads(true);
                    tiskWeb.setWebViewClient(new WebViewClient() {
                        @Override public void onPageFinished(WebView page, String url) {
                            if (page != tiskWeb || isFinishing() || isDestroyed()) return;
                            page.setWebViewClient(new WebViewClient());
                            String name = "Tiskánek";
                            manager.print(name, page.createPrintDocumentAdapter(name),
                                new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                        }
                    });
                    tiskWeb.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
                }
            });
        }

        @JavascriptInterface
        public void pripni() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try { startLockTask(); } catch (Exception e) { /* zařízení to neumí */ }
                }
            });
        }
    }
}
