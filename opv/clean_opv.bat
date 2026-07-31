@echo off
echo ========================================
echo   OPV - Limpieza de Dependencias
echo ========================================
echo.
echo Este script eliminara todas las dependencias instaladas
echo para permitir una instalacion limpia.
echo.
pause

echo.
echo [1/2] Limpiando dependencias del BACKEND...
if exist "backend\node_modules\" (
    echo    - Eliminando backend\node_modules...
    rmdir /s /q "backend\node_modules"
    echo    - Eliminado correctamente
) else (
    echo    - No hay node_modules en backend
)

if exist "backend\package-lock.json" (
    echo    - Eliminando backend\package-lock.json...
    del /q "backend\package-lock.json"
)

if exist "backend\pnpm-lock.yaml" (
    echo    - Eliminando backend\pnpm-lock.yaml...
    del /q "backend\pnpm-lock.yaml"
)

echo.
echo [2/2] Limpiando dependencias del FRONTEND...
if exist "frontend\node_modules\" (
    echo    - Eliminando frontend\node_modules...
    rmdir /s /q "frontend\node_modules"
    echo    - Eliminado correctamente
) else (
    echo    - No hay node_modules en frontend
)

if exist "frontend\package-lock.json" (
    echo    - Eliminando frontend\package-lock.json...
    del /q "frontend\package-lock.json"
)

if exist "frontend\pnpm-lock.yaml" (
    echo    - Eliminando frontend\pnpm-lock.yaml...
    del /q "frontend\pnpm-lock.yaml"
)

echo.
echo ========================================
echo   Limpieza Completada
echo ========================================
echo.
echo Ahora puedes ejecutar start_opv.bat para
echo reinstalar todo desde cero.
echo.
pause
