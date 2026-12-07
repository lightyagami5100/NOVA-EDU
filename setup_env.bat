@echo off
title CYGNUS - Setup
color 0B

echo ==========================================
echo        CYGNUS - Initialization
echo ==========================================

echo [1/4] Checking for Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is NOT installed!
    echo Please install Node.js from https://nodejs.org/
    echo Once installed, restart this script.
    pause
    exit /b
)
echo Node.js is installed.

echo.
echo [2/4] Checking for Ollama...
curl http://127.0.0.1:11434 >nul 2>&1
if %errorlevel% neq 0 (
    color 0E
    echo [WARNING] Could not connect to Ollama.
    echo Please ensure Ollama is installed and RUNNING.
    echo Download Ollama from: https://ollama.com/download
    echo.
    echo Once installed and running, please restart this script.
    echo (You can continue, but the bot will NOT work without Ollama)
) else (
    echo [OK] Ollama is running.
    echo Checking for model 'gemma3:1b'...
    ollama list | findstr "gemma3:1b" >nul
    if %errorlevel% neq 0 (
        echo Model 'gemma3:1b' not found. Pulling it now...
        ollama pull gemma3:1b
    ) else (
        echo Model 'gemma3:1b' is already installed.
    )
)

echo.
echo [3/4] Configuring Environment...
cd chatbot-ollama
if not exist .env.local (
    echo Creating .env.local configuration...
    echo DEFAULT_MODEL=gemma3:1b> .env.local
    echo OLLAMA_HOST=http://127.0.0.1:11434>> .env.local
) else (
    echo Configuration already exists.
)

echo.
echo [4/4] Installing Application Dependencies...
echo This might take a few minutes. Please wait...
call npm install

echo.
echo ==========================================
echo        CYGNUS INSTALLED!
echo ==========================================
echo.
echo Nova Setup Complete!
echo Run 'LAUNCH_NOVA.bat' to start normally.bat' to start.
echo.
pause
