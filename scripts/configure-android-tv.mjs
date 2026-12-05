import { readFile } from "node:fs/promises";
import { writeFile } from "node:fs/promises";

const manifestPath = new URL(
  "../android/app/src/main/AndroidManifest.xml",
  import.meta.url,
);
let manifest;

try {
  manifest = await readFile(manifestPath, "utf8");
} catch (error) {
  throw new Error(
    "Không tìm thấy AndroidManifest.xml. Hãy chạy `npm run android:add` trước.",
    { cause: error },
  );
}

if (!/<activity\b[^>]*android:name="\.MainActivity"[^>]*>[\s\S]*?<\/activity>/.test(manifest)) {
  throw new Error("Không tìm thấy activity .MainActivity trong AndroidManifest.xml.");
}

const activityPattern = /(<activity\b[^>]*android:name="\.MainActivity"[^>]*>)([\s\S]*?)(<\/activity>)/;
manifest = manifest.replace(activityPattern, (activity, opening, body, closing) => {
  const orientedOpening = /android:screenOrientation="[^"]*"/.test(opening)
    ? opening.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="landscape"')
    : opening.replace(/>$/, '\n            android:screenOrientation="landscape">');
  if (body.includes("android.intent.category.LEANBACK_LAUNCHER")) {
    return `${orientedOpening}${body}${closing}`;
  }

  const launcherFilter = /<intent-filter\b[^>]*>[\s\S]*?<action android:name="android\.intent\.action\.MAIN"[\s\S]*?<\/intent-filter>/;
  if (launcherFilter.test(body)) {
    body = body.replace(launcherFilter, (filter) =>
      filter.replace(
        "</intent-filter>",
        '                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />\n            </intent-filter>',
      ),
    );
  } else {
    body += `
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
            </intent-filter>`;
  }

  return `${orientedOpening}${body}${closing}`;
});

for (const feature of ["android.software.leanback", "android.hardware.touchscreen"]) {
  const featureTag = `<uses-feature android:name="${feature}" android:required="false" />`;
  if (!manifest.includes(`android:name="${feature}"`)) {
    manifest = manifest.replace("<application", `    ${featureTag}\n    <application`);
  }
}

await writeFile(manifestPath, manifest);
console.log("Đã bật launcher Android TV (LEANBACK_LAUNCHER).");
