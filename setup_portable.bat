@echo off
title Nova - Portable Environment Setup
color 0D
cls

echo ========================================================
echo               NOVA PORTABILITY WIZARD
echo            Prepping your Drive for Deployment
echo ========================================================
echo.

set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

set "TOOLS_DIR=%ROOT%\tools"
set "NODE_DIR=%TOOLS_DIR%\node"
set "OLLAMA_DIR=%TOOLS_DIR%\ollama"
set "MODELS_DIR=%ROOT%\data\ollama_models"
set "OLLAMA_MODELS=%MODELS_DIR%"
if not exist "%MODELS_DIR%" mkdir "%MODELS_DIR%"

if not exist "%TOOLS_DIR%" mkdir "%TOOLS_DIR%"

:: 1. Setup Node.js
echo [1/3] Configuring Portable Node.js...
if exist "%NODE_DIR%\node.exe" (
    echo    [OK] Portable Node is already present.
) else (
    echo    [SEARCH] Looking for system Node.js to clone...
    node -v >nul 2>&1
    if %errorlevel% equ 0 (
        echo    [INFO] System Node.js found.
        echo    [ACTION] Copying Node requires admin rights or complex bundling.
        echo    [TIP] Please manually download the Node.js binary zip and extract it to:
        echo          %NODE_DIR%
        echo          (See HOW_TO_USB.txt)
    ) else (
        echo    [MISSING] Node.js not found. 
        echo    [ACTION] You must download Node.js binaries to "%NODE_DIR%"
    )
)
echo.

:: 2. Setup Ollama
echo [2/3] Configuring Portable Ollama...
if not exist "%OLLAMA_DIR%" mkdir "%OLLAMA_DIR%"

if exist "%OLLAMA_DIR%\ollama.exe" (
    echo    [OK] Portable Ollama is already present.
) else (
    echo    [SEARCH] Looking for installed Ollama to clone...
    if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" (
        echo    [FOUND] Cloning from Local AppData...
        copy "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" "%OLLAMA_DIR%\" >nul
        if %errorlevel% equ 0 (
             echo    [SUCCESS] Cloned Ollama to USB toolset.
        ) else (
             echo    [ERROR] Failed to copy. You may need to copy it manually.
        )
    ) else (
        echo    [MISSING] Could not find installed Ollama.
        echo    [ACTION] Please copy 'ollama.exe' to "%OLLAMA_DIR%" manualy.
    )
)
echo.

:: 3. Setup Models
echo [3/3] configuring Neural Weights (Models)...
set "REQUIRED_MODEL=gemma3:1b"

:: Check if Ollama is running, if not start it temporarily to pull models
tasklist /FI "IMAGENAME eq ollama.exe" 2>NUL | find /I /N "ollama.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo    [INFO] Ollama is running. Checking model...
    ollama list | findstr "%REQUIRED_MODEL%" >nul
    if %errorlevel% neq 0 (
        echo    [ACTION] Pulling model '%REQUIRED_MODEL%'...
        echo    (This may take a while depending on internet speed)
        ollama pull %REQUIRED_MODEL%
    ) else (
        echo    [OK] Model '%REQUIRED_MODEL%' is ready.
    )
) else (
    echo    [INFO] Starting Ollama temporarily to check models...
    start /min cmd /c "ollama serve"
    timeout /t 5 /nobreak >nul
    
    ollama list | findstr "%REQUIRED_MODEL%" >nul
    if %errorlevel% neq 0 (
        echo    [ACTION] Pulling model '%REQUIRED_MODEL%'...
        ollama pull %REQUIRED_MODEL%
    ) else (
        echo    [OK] Model '%REQUIRED_MODEL%' is ready.
    )
    
    echo    [INFO] Stopping temporary Ollama...
    taskkill /F /IM "ollama.exe" >nul 2>&1
)

echo.
echo ========================================================
echo               SETUP COMPLETE
echo ========================================================
echo.
echo If any items were marked [MISSING] or [ACTION], please follow
echo the manual steps in HOW_TO_USB.txt.
echo.
echo Otherwise, you are ready to run 'usb_run.bat'!
echo.
pause
