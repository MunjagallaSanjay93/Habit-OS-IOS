# HabitOS • iPhone TestFlight from Windows

The mobile dashboard, iOS Firebase config and App scheme are included. No app has been signed, uploaded or published. No web or database deployment is necessary. This TestFlight build connects to the same live Firebase project as your website. Test with a separate Google account first. Never use Delete account to uninstall the beta. Deleting your account affects your website data too.

## 1. Cloud Mac check

1. Extract this archive. Use GitHub Desktop on Windows to make the extracted project a private GitHub repository. Make sure codemagic.yaml and package.json are at its top level. Review changes before pushing. Include ios/App/App/GoogleService-Info.plist, which contains the Firebase client settings, and public/firebase-config.json. Keep all private keys, signing credentials, service accounts, backups and passwords out of Git.
2. Sign in at https://codemagic.io and connect only this private repository. Check the build minute allowance and charges. Select the YAML workflow named HabitOS unsigned iOS build check. Run it manually on your trusted branch. It builds without a distribution certificate. It cannot be installed. If Codemagic requires the Apple integration during initial YAML validation, temporarily keep just the ios-check workflow and restore the full file after step 2.
3. The Windows computer can be shut down once the cloud build has started. Inspect the result in Codemagic. The cloud runner uses a Mac with Xcode. No native compilation was performed in this package's preparation environment.

## 2. Apple setup for a signed build

1. Enroll in the Apple Developer Program at https://developer.apple.com/programs/enroll/ if you do not already have access to a team. Accept applicable agreements. In Certificates, Identifiers & Profiles register an explicit App ID com.habitos.e795f with Sign in with Apple. If unavailable, stop and coordinate a new ID across Xcode, Capacitor, Firebase and Codemagic before signing.
2. Create a new iOS app in https://appstoreconnect.apple.com using that bundle ID, an available name, primary language and unique SKU. Check the target version 5.0.0. This workflow uses the Codemagic project build counter plus one. If you already uploaded a higher number for that version, raise the offset before building.
3. In Firebase Authentication keep Google enabled. For Apple login and revocation configure Apple as a sign-in provider, including the required Apple identifiers and key through Firebase Console. Review https://firebase.google.com/docs/auth/ios/apple. Check that your existing rules support Apple before testing Apple login. No account linking is implemented. Use Google with your existing identity for the same records as the website.
4. In App Store Connect → Users and Access → Integrations, create a dedicated team API key with the permissions needed for uploads. Configure it in Codemagic team integrations with the exact name HabitOS-Apple using issuer ID, key ID and private .p8 file. Never paste this key into chat, source files or GitHub. Save a protected backup. In Codemagic code signing identities generate or import an Apple Distribution certificate with its private key and a matching App Store distribution provisioning profile for com.habitos.e795f including the Sign in with Apple entitlement. Both must belong to the same team. The workflow selects these stored identities.
5. Only run HabitOS TestFlight upload on a trusted branch. A successful signed build uploads an IPA to App Store Connect. Automatic external beta review and public App Store submission are disabled. No website or database rules are deployed.

## 3. Install on your iPhone

After Apple finishes processing, resolve any export compliance questions accurately in App Store Connect → your app → TestFlight. Create an internal testing group, add the build and invite your own eligible App Store Connect user. Install Apple's TestFlight from the iPhone App Store and accept the invitation. Verify real login, relaunch, saving a test habit and loading it from another device. Confirm the app fits the screen and check recovery with disposable test data. Each beta build lasts up to 90 days from upload. Upload a new build before expiry. Keep the website available as a fallback.

The included app wraps the React UI with Capacitor. The cloud runner and Apple signing have not been tested. Local checks covered 17 Node tests, lint, web compilation, iOS asset sync and configuration. Native login and account deletion require device validation. If testing fails, stop distributing the build and use the website. To remove a build use Expire Build in App Store Connect. Leave Firestore intact.

References
- https://developer.apple.com/testflight/
- https://docs.codemagic.io/getting-started/building-an-ionic-app/
- https://docs.codemagic.io/getting-started/building-a-native-ios-app/
