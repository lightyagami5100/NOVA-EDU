@echo off
setlocal
:: FINAL SAFE LAUNCHER (STRICT PORTABLE EDITION)
:: Forces execution from USB tools. Safe fallbacks only if strictly necessary.
title Nova AI Chatbot - FINAL LAUNCHER
color 0b

echo ===================================================
echo      NOVA AI CHATBOT - FINAL DIAGNOSTIC RUN
echo ===================================================
echo.
echo [STEP 1] Starting script...
echo Current Directory: %CD%

:: 1. SETUP PORTABLE PATHS
set "SCRIPT_DIR=%~dp0"
:: Removing trailing backslash safely
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"

:: Detect Tools Folder
if exist "%SCRIPT_DIR%\tools" (
    set "USB_ROOT=%SCRIPT_DIR%"
) else (
    if exist "%SCRIPT_DIR%\..\tools" (
        set "USB_ROOT=%SCRIPT_DIR%\.."
    ) else (
        set "USB_ROOT=%SCRIPT_DIR%"
    )
)

set "NODE_PATH=%USB_ROOT%\tools\node"
set "OLLAMA_PATH=%USB_ROOT%\tools\ollama"
set "OLLAMA_MODELS=%USB_ROOT%\data\ollama_models"

:: 2. GPU & OLLAMA CONFIGURATION
set "OLLAMA_NUM_GPU=999"
set "CUDA_VISIBLE_DEVICES=0"
set "OLLAMA_DEBUG=1"
set "OLLAMA_KEEP_ALIVE=-1"
set "OLLAMA_HOST=127.0.0.1:11434"
set "OLLAMA_ORIGINS=*"
set "OLLAMA_MODELS_DIR=%OLLAMA_MODELS%"

echo [INFO] Configured for GPU Acceleration.

:: 3. PATH INJECTION (Strict Priority)
IF EXIST "%NODE_PATH%\node.exe" (
    echo [INFO] Portable Node detected.
    set "PATH=%NODE_PATH%;%PATH%"
    set "USE_PORTABLE_NODE=1"
) ELSE (
    set "USE_PORTABLE_NODE=0"
)

IF EXIST "%OLLAMA_PATH%\ollama.exe" (
    echo [INFO] Portable Ollama detected.
    set "PATH=%OLLAMA_PATH%;%PATH%"
    set "USE_PORTABLE_OLLAMA=1"
) ELSE (
    set "USE_PORTABLE_OLLAMA=0"
)

:: 4. START OLLAMA
echo [STEP 2] Initializing Brain (Ollama)...
taskkill /F /IM "ollama.exe" >nul 2>&1
timeout /t 1 /nobreak >nul

:: Check for Models
if exist "%OLLAMA_MODELS%" (
    dir "%OLLAMA_MODELS%" /b >nul 2>&1
    if errorlevel 1 echo [WARNING] Model library appears empty! Chat may not work.
) else (
    echo [WARNING] Models directory missing! Chat will definitely NOT work.
    echo EXPECTED PATH: %OLLAMA_MODELS%
)

if "%USE_PORTABLE_OLLAMA%"=="1" (
    echo [INFO] Starting Portable Ollama...
    start "Nova Engine (Ollama)" /MIN cmd /k "%OLLAMA_PATH%\ollama.exe" serve
) else (
    echo [WARNING] Portable Ollama missing. Trying System Ollama...
    start "Nova Engine (Ollama)" /MIN cmd /k ollama serve
)

:: Wait for it to spin up with Smart Check
echo [INFO] Waiting for Ollama Connection...
cmd /c "for /l %%x in (1,1,10) do (curl -s --head http://127.0.0.1:11434 >nul && exit 0 || timeout /t 1 >nul)"


:: ---------------------------------------------------------
:: ORIGINAL ROBUST USER LOGIC (MODIFIED FOR STRICT PORTABLE)
:: ---------------------------------------------------------

:: Change directory to script location
cd /d "%~dp0"
echo [STEP 3] Switched to script directory: %CD%

:: Check if we are in the root and need to go deeper
IF EXIST "chatbot-ollama" (
    echo [INFO] Found 'chatbot-ollama' folder. Entering...
    cd chatbot-ollama
    echo [INFO] New Directory: %CD%
)

:: Check Node
echo [STEP 4] Checking Node.js...
if "%USE_PORTABLE_NODE%"=="1" (
    echo [OK] Using USB Node: %NODE_PATH%\node.exe
) else (
    echo [WARNING] USB Node not found. Checking System...
    where node
    IF ERRORLEVEL 1 GOTO NO_NODE
    echo [OK] System Node found.
)

:: Check NPM
echo [STEP 5] Checking NPM...
if "%USE_PORTABLE_NODE%"=="1" (
    echo [OK] Using USB NPM: %NODE_PATH%\npm.cmd
) else (
    where npm
    IF ERRORLEVEL 1 GOTO NO_NPM
    echo [OK] System NPM found.
)

:: Check Modules
echo [STEP 6] Checking project files...
IF NOT EXIST "node_modules" GOTO FIX_MODULES
echo [OK] Dependencies found.
GOTO CHECK_BUILD

:FIX_MODULES
echo [WARNING] node_modules missing! Auto-repairing...
if "%USE_PORTABLE_NODE%"=="1" (
    call "%NODE_PATH%\npm.cmd" install
) else (
    call npm install
)
IF ERRORLEVEL 1 GOTO NO_MODULES
echo [OK] Dependencies installed.

:CHECK_BUILD
:: Check Build
echo [STEP 7] Checking for production build...
IF EXIST ".next\BUILD_ID" GOTO RUN_PROD

echo [INFO] Production build missing.
echo [SYSTEM] Compiling Nova for Production (This happens once)...
if "%USE_PORTABLE_NODE%"=="1" (
    call "%NODE_PATH%\npm.cmd" run build
) else (
    call npm run build
)
IF ERRORLEVEL 1 GOTO BUILD_FAILED

echo [INFO] Build Successful.
GOTO RUN_PROD

:BUILD_FAILED
echo [ERROR] Build failed! Falling back to Dev mode...
GOTO RUN_DEV

:RUN_DEV
echo.
echo [INFO] STARTING IN DEVELOPMENT MODE
echo [INFO] This might take 1 minute to start.
echo [INFO] Please keep this window open.
echo [INFO] The browser will open automatically when ready...
echo.
:: Smart Wait
start /b cmd /c "for /l %%x in (1,1,60) do (curl -s --head http://localhost:3000 >nul && (start "" "http://localhost:3000" & exit) || timeout /t 1 >nul)"

if "%USE_PORTABLE_NODE%"=="1" (
    call "%NODE_PATH%\npm.cmd" run dev
) else (
    call npm run dev
)
IF ERRORLEVEL 1 GOTO CRASHED
GOTO END

:RUN_PROD
echo.
echo [INFO] STARTING IN PRODUCTION MODE
echo [INFO] Optimized for performance.
echo.
:: Smart Wait
start /b cmd /c "for /l %%x in (1,1,60) do (curl -s --head http://localhost:3000 >nul && (start "" "http://localhost:3000" & exit) || timeout /t 1 >nul)"

if "%USE_PORTABLE_NODE%"=="1" (
    call "%NODE_PATH%\npm.cmd" start
) else (
    call npm start
)
IF ERRORLEVEL 1 GOTO CRASHED
GOTO END

:NO_NODE
echo.
echo [FATAL ERROR] Node.js is missing!
echo You cannot run this app without Node.js.
echo TIP: Ensure 'tools\node' exists on your USB.
pause
GOTO END

:NO_NPM
echo.
echo [FATAL ERROR] NPM is missing!
pause
GOTO END

:NO_MODULES
echo.
echo [FATAL ERROR] node_modules folder is missing and auto-install failed!
echo Please run 'setup_portable.bat' or check your internet connection.
pause
GOTO END

:CRASHED
echo.
echo [CRITICAL FAILURE] The application crashed.
echo Read the error logs above.
pause
GOTO END

:END
echo.
echo [INFO] Session ended.
cmd /k
