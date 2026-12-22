package cz.krovak.tiskanek;

import android.app.Activity;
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

    private class Most {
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
