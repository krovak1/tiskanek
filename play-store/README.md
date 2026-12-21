# Tiskánek – build pro Google Play

Tato složka je oddělený Gradle projekt. Původní APK build v kořeni repozitáře zůstává beze změny.

## Co používá z původního projektu

- `app/AndroidManifest.xml`
- `app/java`
- `app/res`
- `app/assets`
- `VERSION`
- `klic/tiskanek.jks`

Zdrojové soubory se nekopírují. Gradle je čte přímo z původních složek, takže oprava v původní aplikaci se projeví i v Play buildu.

## Parametry

- applicationId: `cz.krovak.tiskanek`
- minSdk: 24
- targetSdk: 36
- compileSdk: 36
- výstup: `play-store/app/build/outputs/bundle/release/app-release.aab`

## Lokální build

Potřebuješ JDK 17 a Gradle 8.11.1. V kořeni repozitáře spusť:

```bash
TISKANEK_HESLO='heslo-ke-keystore' TISKANEK_ALIAS='alias' \
  gradle -p play-store bundleRelease
```

Klíč musí být v `klic/tiskanek.jks`. Pokud tam není, build vytvoří nepodepsaný AAB, který Google Play nepřijme.

## GitHub Actions

Workflow `.github/workflows/aab.yml` se spouští při pushi do větve `play-store` nebo ručně v záložce Actions. Používá existující Secrets `TISKANEK_KLIC` a `TISKANEK_HESLO` a výsledný podepsaný AAB uloží jako artifact.

## Důležité

- Větev `main` a původní soubory se nemění.
- Do Google Play nahraj AAB, ne APK.
- Před prvním vydáním zkontroluj verzi ve `VERSION`.
- Podpisový klíč nikdy nedávej do repozitáře.
