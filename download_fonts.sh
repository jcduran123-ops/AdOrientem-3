#!/bin/bash
# download_fonts.sh — Download Byzantine fonts for Ad Orientem
# Run from the project root: bash download_fonts.sh

set -e
echo "Downloading Byzantine liturgical fonts..."

mkdir -p assets/fonts

# IM Fell English (matches Byzantine liturgical book typography)
echo "→ IM Fell English (Regular)..."
curl -sL "https://fonts.gstatic.com/s/imfellenglish/v16/Ktk1ALSLW8zDe0rthJysWo9alAqef7-E.ttf" \
  -o assets/fonts/IMFellEnglish-Regular.ttf

echo "→ IM Fell English (Italic)..."
curl -sL "https://fonts.gstatic.com/s/imfellenglish/v16/Ktk3ALSLW8zDe0rthJysWo9alA6yRJWCHnBi.ttf" \
  -o assets/fonts/IMFellEnglish-Italic.ttf

# Cinzel (classical display font for headers)
echo "→ Cinzel (Regular)..."
curl -sL "https://fonts.gstatic.com/s/cinzel/v23/8vIU7ww63mVu7gt79mT7.ttf" \
  -o assets/fonts/Cinzel-Regular.ttf

echo "→ Cinzel (Bold)..."
curl -sL "https://fonts.gstatic.com/s/cinzel/v23/8vIU7ww63mVu7gt7ymT7.ttf" \
  -o assets/fonts/Cinzel-Bold.ttf

echo ""
echo "✓ Fonts downloaded to assets/fonts/"
echo "  Run 'npx expo start' to launch the app."
