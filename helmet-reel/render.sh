#!/bin/sh
# renders the finished reel to out/helmet_reel.mp4
set -e
cd "$(dirname "$0")"
SHELL_BIN=$(find /opt/pw-browsers -type f \( -name chrome-headless-shell -o -name headless_shell \) 2>/dev/null | head -1)
npx remotion render src/index.tsx Reel out/helmet_reel.mp4 --codec h264 --crf 20 ${SHELL_BIN:+--browser-executable="$SHELL_BIN"}
