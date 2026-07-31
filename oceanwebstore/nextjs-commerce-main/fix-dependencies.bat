@echo off
echo ========================================
echo   REPARANDO DEPENDENCIAS
echo ========================================
echo.

echo [1/5] Deteniendo servidor Next.js si esta corriendo...
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo.
echo [2/5] Limpiando node_modules y cache...
if exist "node_modules" (
    echo    - Eliminando node_modules...
    rmdir /s /q "node_modules"
)

if exist ".next" (
    echo    - Eliminando .next...
    rmdir /s /q ".next"
)

if exist "pnpm-lock.yaml" (
    echo    - Eliminando pnpm-lock.yaml...
    del /f /q "pnpm-lock.yaml"
)

echo.
echo [3/5] Limpiando cache de pnpm...
call pnpm store prune
call pnpm cache clean --force

echo.
echo [4/5] Reinstalando dependencias desde cero...
call pnpm install --no-frozen-lockfile

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Fallo al instalar dependencias
    echo Intentando con npm como alternativa...
    call npm install
)

echo.
echo [5/5] Verificando instalacion...
if exist "node_modules" (
    echo    ✓ node_modules creado correctamente
) else (
    echo    ✗ ERROR: node_modules no existe
    pause
    exit /b 1
)

echo.
echo ========================================
echo   DEPENDENCIAS REPARADAS
echo ========================================
echo.
echo Ahora puedes ejecutar: pnpm run dev
echo.
pause
