# Créer l’application

Il faut Node.js, Android Studio, et un Mac avec Xcode pour iPhone.
Avant tout, remplacez `com.example.undercovernotes` dans `capacitor.config.json` par votre identifiant (il ne pourra plus changer après publication).

Dans ce dossier :

    npm install @capacitor/core @capacitor/android @capacitor/ios
    npm install -D @capacitor/cli @capacitor/assets
    npx cap add android
    npx cap add ios
    npx capacitor-assets generate
    npx cap sync

- Android : `npx cap open android`, puis Build > Generate Signed App Bundle.
- iPhone : `npx cap open ios`, choisissez votre équipe dans Signing, puis Product > Archive.

Après une modification du dossier `www`, relancez `npx cap sync`.
