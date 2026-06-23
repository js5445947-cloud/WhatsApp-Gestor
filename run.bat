@echo off
setlocal enabledelayedexpansion

echo.
echo ============================================================
echo   WhatsApp Gestor - BIMCAT Consultants
echo ============================================================
echo.

REM Verificar dependencias
echo Verificando dependencias...
node check-dependencies.js
if errorlevel 1 (
    echo.
    echo Presiona una tecla para salir...
    pause > nul
    exit /b 1
)

echo.
echo Iniciando servicios...
echo.

REM Iniciar Backend en nueva ventana
start "WhatsApp Gestor - Backend" cmd /k "cd /d %CD% && node backend\whatsapp-web.js"
timeout /t 2 /nobreak

REM Iniciar Frontend en nueva ventana
start "WhatsApp Gestor - Frontend" cmd /k "cd /d %CD% && node server.js"
timeout /t 2 /nobreak

REM Abrir navegador
echo.
echo Abriendo navegador en 3 segundos...
timeout /t 3 /nobreak
start "" "http://localhost:8080"

echo.
echo ✅ WhatsApp Gestor iniciado correctamente
echo.
echo Accede a: http://localhost:8080
echo.
echo Para cerrar:
echo   - Cierra ambas ventanas de CMD
echo   - O presiona Ctrl+C en cada una
echo.

endlocal