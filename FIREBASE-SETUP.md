# Connect HabitOS to your own Firebase project

## 1. Create a private test project

- Open https://console.firebase.google.com/ with the project owner's Google account. Create a dedicated project. Keep the project ID for the commands below. Do not reuse an unrelated production database or hosting site.
- Under Project settings → General → Your apps, register a Web app. Copy the Web configuration values. The Google Play Console is unrelated to this database setup.
- Under Authentication → Sign-in method, enable Google, set the support email and save. Under Authentication → Settings → Authorized domains, add the exact hostnames you will use. Include localhost for the local instructions below. No scheme or port. Use the project’s default firebaseapp.com authDomain.
- Under Firestore Database, create the default database in Native mode with production rules. Choose a suitable data location. Do not use open test rules. This project uses Cloud Firestore, not Realtime Database.
- Review Firebase usage and budget alerts before public testing. Account sign-in does not restrict registrations to a private beta list.

## 2. Enter your public Web configuration

Extract the source ZIP and edit public/firebase-config.json. Enter the actual string values for apiKey, authDomain, projectId, appId and messagingSenderId. Use quoted JSON keys and no trailing commas. Use the Web app ID containing :web:. Do not paste a JavaScript variable declaration. Never insert a private key, OAuth client secret, admin SDK credentials, access token, service account or password.

With Node.js 24 installed, open a terminal at the extracted project root and run

    node scripts/configure.mjs

This checks the expected fields and copies only Web configuration into dist and both prebuilt mobile asset folders. It does not contact Google or verify access. If using the web-only ZIP, fill in firebase-config.json at its root manually and deploy the rules from the source ZIP first. The browser fetches configuration at startup. It is public by design.

## 3. Deploy the database rules

For a new dedicated project, run the following from the source folder. Replace YOUR_PROJECT_ID everywhere. Verify the project before deploying. Deployment replaces the selected project's Firestore rules.

    npm install -g firebase-tools
    firebase login
    firebase projects:list
    firebase deploy --only firestore:rules,firestore:indexes --project YOUR_PROJECT_ID

Alternatively paste the supplied firestore.rules into the Firestore Rules editor and Publish. The included index file also exempts the compressed data field from indexing. Do not weaken rules to fix a permission error. Check the Google provider, verified email and matching project IDs. Access is restricted to the signed-in Google UID. A project administrator still has privileged access.

## 4. Test locally and deploy

    node start.mjs

Open http://localhost:4173/ in Chrome. Allow the Google popup. Use Continue with Google and add a test task. Wait for “Saved to cloud”. Verify the document accounts/{uid}/workspaces/current in Firestore. Use a second browser profile to test recovery. A different Google account should see an empty dashboard. Verify a backup export, then sign out on shared devices.

For optional Firebase Hosting on a dedicated site, after local checks run

    firebase deploy --only hosting --project YOUR_PROJECT_ID

Only dist is served. For a different static host upload the configured dist contents to a dedicated HTTPS origin. Allow the Google authentication popup and register the hostname. Avoid caching firebase-config.json, sw.js and index.html. Never publish your old JSON backups or project administration files.

## 5. Rebuild and test with no real account

    npm ci
    npm test
    npm run lint
    npm run mobile

The last command builds the web app and synchronizes native assets. Use npm run build for the web build alone. Build dependencies require a registry or populated cache. The production build contains no mock login.

For an isolated test use Node 24, Java 21, Firebase CLI 14.27.0, Python Playwright and Chromium. Set CHROME_BIN to the browser executable if needed, PYTHON to the Python executable if different. From the project root run

    npx --yes firebase-tools@14.27.0 emulators:exec --only auth,firestore --project demo-habitos "node tests/run-cloud.mjs"

The demo emulator mode runs only on a loopback Vite development server with .env.emulator. It simulates Google identities. The test does not verify the external Google consent screen. No test records are copied to your live project.

## References

- https://firebase.google.com/docs/auth/web/google-signin
- https://firebase.google.com/docs/firestore/security/rules-conditions
- https://firebase.google.com/docs/firestore/manage-data/transactions
- https://firebase.google.com/docs/emulator-suite
