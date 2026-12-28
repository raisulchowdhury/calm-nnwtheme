#!/bin/bash
# build.sh mac|"iPad name"|"iPhone name" outdir
set -euo pipefail
target="$1"; out="$2"; here="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$out"
if [[ "$target" == mac ]]; then
	node "$here/pages.mjs" mac "$RUNNER_TEMP/mac"
	swiftc -O "$here/Shot.swift" -o "$RUNNER_TEMP/shotmac"
	"$RUNNER_TEMP/shotmac" "$RUNNER_TEMP/mac" "$out"
	exit
fi
kind=iphone; [[ "$target" == *iPad* ]] && kind=ipad
app="$RUNNER_TEMP/$kind.app"; mkdir -p "$app"
node "$here/pages.mjs" "$kind" "$app"
sdk="$(xcrun --sdk iphonesimulator --show-sdk-path)"
xcrun swiftc -O -sdk "$sdk" -target arm64-apple-ios17.0-simulator "$here/Shot.swift" -o "$app/Shot"
cat > "$app/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict><key>CFBundleIdentifier</key><string>xyz.shot</string><key>CFBundleExecutable</key><string>Shot</string><key>CFBundleName</key><string>Shot</string><key>CFBundlePackageType</key><string>APPL</string><key>CFBundleShortVersionString</key><string>1</string><key>CFBundleVersion</key><string>1</string><key>LSRequiresIPhoneOS</key><true/><key>UIDeviceFamily</key><array><integer>1</integer><integer>2</integer></array><key>UILaunchScreen</key><dict/><key>UIRequiresFullScreen</key><true/><key>MinimumOSVersion</key><string>17.0</string></dict></plist>
P
codesign -s - --force "$app"
udid="$(xcrun simctl list devices available -j | node -e 'const d=JSON.parse(require("fs").readFileSync(0)).devices;const want=process.argv[1];const all=Object.entries(d).filter(([k])=>k.includes("iOS")).sort((a,b)=>b[0].localeCompare(a[0],undefined,{numeric:true})).flatMap(([k,v])=>v.map(x=>({...x,k})));const m=all.find(x=>x.name.startsWith(want));console.error(m?m.name+" "+m.k:all.map(x=>x.name).join(", "));console.log(m.udid)' "$target")"
xcrun simctl boot "$udid"; xcrun simctl bootstatus "$udid" >/dev/null
xcrun simctl install "$udid" "$app"
xcrun simctl launch "$udid" xyz.shot
docs="$(xcrun simctl get_app_container "$udid" xyz.shot data)/Documents"
for i in $(seq 1 300); do [[ -f "$docs/done" ]] && break; sleep 1; done
cp "$docs"/* "$out"/
test -f "$out/done"
