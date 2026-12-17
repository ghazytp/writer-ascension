#!/usr/bin/env bash
set -euo pipefail

EXEC_NAME="WriterAscension"
APP_BUNDLE="Writer Ascension.app"
MODULE_CACHE="/tmp/writerascension-modulecache"
mkdir -p "${MODULE_CACHE}"

echo "Generating custom AppIcon.icns..."
python3 scripts/generate_icon.py

echo "Building ${APP_BUNDLE} (release v1.0.0)..."
rm -rf "${APP_BUNDLE}"
mkdir -p "${APP_BUNDLE}/Contents/MacOS"
mkdir -p "${APP_BUNDLE}/Contents/Resources"

CLANG_MODULE_CACHE_PATH="${MODULE_CACHE}" swiftc \
    -O \
    -module-cache-path "${MODULE_CACHE}" \
    -target arm64-apple-macosx13.0 \
    -framework AppKit \
    -framework WebKit \
    -framework ApplicationServices \
    -framework ServiceManagement \
    Sources/WriterAscension/KeystrokeMonitor.swift \
    Sources/WriterAscension/MenuBarRenderer.swift \
    Sources/WriterAscension/AppDelegate.swift \
    Sources/WriterAscension/main.swift \
    -o "${APP_BUNDLE}/Contents/MacOS/${EXEC_NAME}"

cp -R Web/* "${APP_BUNDLE}/Contents/Resources/"
cp Resources/AppIcon.icns "${APP_BUNDLE}/Contents/Resources/AppIcon.icns"

cat > "${APP_BUNDLE}/Contents/Info.plist" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleName</key>
    <string>Writer Ascension</string>
    <key>CFBundleDisplayName</key>
    <string>Writer Ascension</string>
    <key>CFBundleIdentifier</key>
    <string>com.local.writerascension</string>
    <key>CFBundleVersion</key>
    <string>1.0.0</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0.0</string>
    <key>CFBundleExecutable</key>
    <string>WriterAscension</string>
    <key>CFBundleIconFile</key>
    <string>AppIcon</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>LSMinimumSystemVersion</key>
    <string>13.0</string>
    <key>LSUIElement</key>
    <true/>
    <key>NSHighResolutionCapable</key>
    <true/>
</dict>
</plist>
EOF

echo "Ad-hoc signing ${APP_BUNDLE}..."
codesign --force --deep --sign - "${APP_BUNDLE}"

echo "Done! Bundle size:"
du -sh "${APP_BUNDLE}"
