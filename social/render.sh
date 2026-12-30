#!/bin/sh
# Renders social/*.html to social/out/*.png with headless Chrome, each at the
# size its <meta name="size"> gives (1080x1350 for Facebook, 1080x1920 for a
# WhatsApp status). macOS only: the emojis and the handwriting come from it.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p social/out
for src in social/*.html; do
	name=$(basename "$src" .html)
	size=$(sed -n 's/.*<meta name="size" content="\([0-9]*\)x\([0-9]*\)".*/\1,\2/p' "$src")
	"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
		--allow-file-access-from-files --virtual-time-budget=3000 \
		--window-size="$size" --screenshot="$PWD/social/out/$name.png" "file://$PWD/$src" 2>/dev/null
	echo "social/out/$name.png"
done
