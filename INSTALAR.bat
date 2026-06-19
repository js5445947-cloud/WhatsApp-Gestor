@echo off
chcp 65001 >nul
color 0A
cls
echo.
echo ╔═══════════════════════════════════════════════════════════════════╗
echo ║                                                                   ║
echo ║           WhatsApp Gestor - Instalador Automático                ║
echo ║                  BIMCAT Consultants                              ║
echo ║                                                                   ║
echo ╚═══════════════════════════════════════════════════════════════════╝
echo.

echo [1/5] Verificando Node.js...
node -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ✗ ERROR: Node.js no está instalado
    echo.
    echo Descárgalo desde: https://nodejs.org/ (Versión LTS)
    echo.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% detectado
echo.

echo [2/5] Verificando Chrome...
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    echo ✓ Chrome encontrado en Program Files
    set CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe
) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    echo ✓ Chrome encontrado en Program Files (x86)
    set CHROME_PATH=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe
) else (
    echo ✗ Chrome no encontrado
    echo.
    echo Descárgalo desde: https://www.google.com/chrome/
    echo.
    pause
    exit /b 1
)
echo.

echo [3/5] Instalando dependencias npm...
echo (Esto puede tardar 2-5 minutos, por favor espera...)
echo.
call npm install
if errorlevel 1 (
    echo.
    echo ✗ Error en npm install
    echo.
    pause
    exit /b 1
)
echo ✓ Dependencias instaladas correctamente
echo.

echo [4/5] Instalando Chrome para Puppeteer...
echo (Esto descargará ~300MB, por favor espera...)
echo.
call npx puppeteer browsers install chrome
if errorlevel 1 (
    echo ✗ Error instalando Chrome para Puppeteer
    echo Intentando con --with-deps...
    call npx puppeteer browsers install chrome --with-deps
)
echo ✓ Chrome para Puppeteer instalado
echo.

echo [5/5] Creando archivo de ejecución...
(
echo @echo off
echo setlocal enabledelayedexpansion
echo set PUPPETEER_EXECUTABLE_PATH=!CHROME_PATH!
echo start "WhatsApp Backend" cmd /k node backend\whatsapp-web.js
echo timeout /t 3
echo start "WhatsApp Frontend" cmd /k node server.js
echo timeout /t 2
echo start "" "http://localhost:8080"
) > run-configured.bat
echo ✓ Archivo de ejecución creado
echo.

echo.
echo ╔═══════════════════════════════════════════════════════════════════╗
echo ║                                                                   ║
echo ║             ✓ ¡INSTALACIÓN COMPLETADA CON ÉXITO!                ║
echo ║                                                                   ║
echo ║  PRÓXIMOS PASOS:                                                 ║
echo ║  1. Haz doble click en "run-configured.bat"                      ║
echo ║  2. Se abrirán 3 ventanas (backend, frontend y navegador)       ║
echo ║  3. ¡Listo! Escanea el QR y empieza a usar                      ║
echo ║                                                                   ║
echo ║  Para próximas ejecuciones: usa "run-configured.bat"             ║
echo ║                                                                   ║
echo ╚═══════════════════════════════════════════════════════════════════╝
echo.
pause