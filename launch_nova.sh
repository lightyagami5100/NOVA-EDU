#!/usr/bin/env bash
# ====================================================================
# Nova Edu (Neural Campus OS 3.0) - One-Click Launcher for Linux
# ====================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -d "$SCRIPT_DIR/chatbot-ollama" ]; then
  APP_DIR="$SCRIPT_DIR/chatbot-ollama"
else
  APP_DIR="$SCRIPT_DIR"
fi

echo "=========================================================="
echo "  🏛️  NOVA EDU // NEURAL CAMPUS OS 3.0 (FBISE 2026)"
echo "  Starting campus server..."
echo "=========================================================="

cd "$APP_DIR" || exit 1

# Launch browser after a brief pause
(
  sleep 2
  if command -v xdg-open > /dev/null; then
    xdg-open "http://localhost:3000"
  elif command -v sensible-browser > /dev/null; then
    sensible-browser "http://localhost:3000"
  elif command -v google-chrome > /dev/null; then
    google-chrome "http://localhost:3000"
  elif command -v firefox > /dev/null; then
    firefox "http://localhost:3000"
  fi
) &

# Run Next.js Development Server
npm run dev
