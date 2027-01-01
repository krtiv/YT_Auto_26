#!/bin/sh
# renders the horizontal video to out/helmet_wide.mp4
set -e
cd "$(dirname "$0")"
SHELL_BIN=$(find /opt/pw-browsers -type f \( -name chrome-headless-shell -o -name headless_shell \) 2>/dev/null | head -1)
npx remotion render src/index.tsx Wide out/helmet_wide.mp4 --codec h264 --crf 21 ${SHELL_BIN:+--browser-executable="$SHELL_BIN"}
