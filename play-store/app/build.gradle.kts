plugins {
    id("com.android.application")
}

val verze = rootProject.file("../VERSION").readText().trim()
val (a, b, c) = verze.split(".").map { it.toInt() }
val verzeKod = a * 10000 + b * 100 + c
val klic = rootProject.file("../klic/tiskanek.jks")

android {
    namespace = "cz.krovak.tiskanek"
    compileSdk = 36

    defaultConfig {
        applicationId = "cz.krovak.tiskanek"
        minSdk = 24
        targetSdk = 36
        versionCode = verzeKod
        versionName = verze
    }

    sourceSets {
        getByName("main") {
            manifest.srcFile("../../app/AndroidManifest.xml")
            java.srcDirs("../../app/java")
            res.srcDirs("../../app/res")
            assets.srcDirs("../../app/assets")
        }
    }

    signingConfigs {
        create("release") {
            if (klic.exists()) {
                storeFile = klic
                storePassword = System.getenv("TISKANEK_HESLO")
                keyAlias = System.getenv("TISKANEK_ALIAS") ?: "tiskanek"
                keyPassword = System.getenv("TISKANEK_HESLO")
            }
        }
    }

    buildTypes {
        getByName("release") {
            isMinifyEnabled = false
            if (klic.exists()) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }
}
