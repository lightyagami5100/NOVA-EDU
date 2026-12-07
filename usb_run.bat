@echo off
title Nova Portable - Startup
color 0B
cls

echo ========================================================
echo               CYGNUS SYSTEMS ONLINE
echo            Portable Neural Link Initiated
echo ========================================================
echo.

:: 1. Define Paths & Variables
set "USB_ROOT=%~dp0"
:: Remove trailing backslash if present
if "%USB_ROOT:~-1%"=="\" set "USB_ROOT=%USB_ROOT:~0,-1%"

set "NODE_PATH=%USB_ROOT%\tools\node"
set "OLLAMA_PATH=%USB_ROOT%\tools\ollama"
set "OLLAMA_MODELS=%USB_ROOT%\data\ollama_models"
set "PROJECT_DIR=%USB_ROOT%\chatbot-ollama"

:: Environment Variables for Ollama
set "OLLAMA_NUM_GPU=999"
set "CUDA_VISIBLE_DEVICES=0"
set "OLLAMA_DEBUG=1"
set "OLLAMA_KEEP_ALIVE=-1"
set "OLLAMA_HOST=127.0.0.1:11434"
:: Important: Point Ollama to the portable models directory
set "OLLAMA_MODELS_DIR=%OLLAMA_MODELS%"

:: GPU Detection
echo [SYSTEM] Scanning for Neural Processing Unit (GPU)...
where nvidia-smi >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] NVIDIA GPU Detected.
    for /f "tokens=2 delims=:" %%i in ('nvidia-smi -L') do echo [HARDWARE] %%i
    echo [SYSTEM] Engaging GPU Acceleration...
) else (
    echo [WARNING] No NVIDIA GPU drivers detected.
    echo [INFO] System will run on CPU (Slower).
    echo [TIP] Install NVIDIA Drivers to enable "Buttery Smooth" mode.
)

:: 2. Check for Portable Tools
echo [SYSTEM] Checking Integrity of Portable Core...

set "USE_SYSTEM_NODE=0"
set "USE_SYSTEM_OLLAMA=0"

if not exist "%NODE_PATH%\node.exe" (
    echo [WARNING] Portable Node.js not found in tools\node.
    echo [SYSTEM] Attempting to locate System Node.js...
    node -v >nul 2>&1
    if %errorlevel% neq 0 (
        color 0C
        echo [CRITICAL ERROR] No Node.js found (Portable or System).
        echo Nova cannot function without a neural interface (Node.js).
        echo.
        echo Please run 'setup_portable.bat' to configure this drive.
        pause
        exit /b
    ) else (
        echo [SYSTEM] System Node.js detected. Using Host Resources.
        set "USE_SYSTEM_NODE=1"
    )
)

if not exist "%OLLAMA_PATH%\ollama.exe" (
    echo [WARNING] Portable Ollama not found in tools\ollama.
    echo [SYSTEM] Attempting to locate System Ollama...
    where ollama >nul 2>&1
    if %errorlevel% neq 0 (
        color 0C
        echo [CRITICAL ERROR] No Ollama found (Portable or System).
        echo Nova cannot function without the Core Intelligence Engine.
        echo.
        echo Please run 'setup_portable.bat' to configure this drive.
        pause
        exit /b
    ) else (
        echo [SYSTEM] System Ollama detected. Using Host Resources.
        set "USE_SYSTEM_OLLAMA=1"
    )
)

:: 3. Inject Paths for this Session
echo [SYSTEM] Injecting Neural Drivers...
if "%USE_SYSTEM_NODE%"=="0" set "PATH=%NODE_PATH%;%PATH%"
if "%USE_SYSTEM_OLLAMA%"=="0" set "PATH=%OLLAMA_PATH%;%PATH%"

:: 4. Manage Ollama Service
echo [SYSTEM] Initializing Core Intelligence Engine (Ollama)...
taskkill /F /IM "ollama.exe" >nul 2>&1
timeout /t 1 /nobreak >nul

if "%USE_SYSTEM_OLLAMA%"=="0" (
    start "Nova Engine (Ollama)" /MIN cmd /k "%OLLAMA_PATH%\ollama.exe" serve
) else (
    start "Nova Engine (Ollama)" /MIN cmd /k ollama serve
)

:: Wait for Ollama to spin up
echo [SYSTEM] Waiting for Neural Synapse Connection...
timeout /t 4 /nobreak >nul

:: 5. Check dependencies within project
echo [SYSTEM] verifying Project Dependencies...
cd "%PROJECT_DIR%"

if not exist "node_modules" (
    echo [WARNING] 'node_modules' missing. First time initialization required.
    echo [SYSTEM] Installing Dependencies via NPM...
    
    if "%USE_SYSTEM_NODE%"=="0" (
        call "%NODE_PATH%\npm.cmd" install
    ) else (
        call npm install
    )
    
    if %errorlevel% neq 0 (
        color 0C
        echo [ERROR] Failed to install dependencies.
        echo please check your internet connection or node configuration.
        pause
        exit /b
    )
)

:: 6. Launch Application
echo [SYSTEM] Launching User Interface...

:: Build check - if .next doesn't exist, we must build.
if not exist ".next" (
    echo [SYSTEM] No optimized build found. Compiling Nova (This happens once)...
    if "%USE_SYSTEM_NODE%"=="0" (
        call "%NODE_PATH%\npx.cmd" next build
    ) else (
        call npx next build
    )
    
    if %errorlevel% neq 0 (
        echo [ERROR] Build failed! Attempting dev mode fallback...
    )
)

echo [SYSTEM] Opening Interface Portal...
start "" "http://localhost:3000"

echo [SYSTEM] Starting Next.js Server...
if "%USE_SYSTEM_NODE%"=="0" (
    "%NODE_PATH%\node.exe" "node_modules\next\dist\bin\next" start
) else (
    call npm start
)

if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Server crashed or failed to start!
    echo Check the error logs above.
    pause
    exit /b
)

echo.
echo [SYSTEM] Session Terminated.
pause
