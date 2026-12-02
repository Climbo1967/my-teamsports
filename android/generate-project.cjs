// Generates the Android project for the My-Team Sports Play Store app
// (a Trusted Web Activity: the website running full screen in Chrome).
//
// Everything about the app lives in twa-manifest.json next to this file:
// package id, name, start address, colours, icon, version. Change it there,
// bump appVersionCode for every upload to Play, then run this again.
//
// To build (first done 2026-12-02; needs Java 17 or newer and the Android
// command-line tools with platform android-36 and build-tools 36.1.0):
//
//   cd android
//   npm install @bubblewrap/cli@1.28.1
//   node generate-project.cjs            -> writes ./project
//   cd project
//   echo "sdk.dir=/path/to/android-sdk" > local.properties
//   ./gradlew bundleRelease              -> app/build/outputs/bundle/release/app-release.aab
//
// The bundle comes out UNSIGNED. Signing is done separately with the upload
// key, which is never kept in this repository (see .gitignore).

const path = require("path");
const core = require("@bubblewrap/core");

(async () => {
  const manifestFile = path.join(__dirname, "twa-manifest.json");
  const twaManifest = await core.TwaManifest.fromFile(manifestFile);
  const problem = twaManifest.validate();
  if (problem) throw new Error(`twa-manifest.json is not valid: ${problem}`);

  const target = path.join(__dirname, "project");
  await new core.TwaGenerator().createTwaProject(target, twaManifest, new core.ConsoleLog("generate"));
  console.log(`Android project written to ${target}`);
  console.log(`${twaManifest.packageId} version ${twaManifest.appVersionCode} (${twaManifest.appVersionName})`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
