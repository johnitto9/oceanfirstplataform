@echo off
echo ========================================
echo   OPV - Ocean Payment Validator
echo   Iniciando Backend y Frontend
echo ========================================
echo.

REM Verificar si Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js no esta instalado. Por favor instale Node.js desde https://nodejs.org/
    pause
    exit /b 1
)

REM Verificar si pnpm está instalado
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [!] pnpm no encontrado. Instalando pnpm globalmente...
    call npm install -g pnpm
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Fallo al instalar pnpm
        pause
        exit /b 1
    )
    echo    - pnpm instalado correctamente
)

echo [1/5] Verificando e instalando dependencias del BACKEND...
cd backend

REM Verificar si node_modules existe y si package.json cambio
set REINSTALL_BACKEND=0
if not exist "node_modules\" set REINSTALL_BACKEND=1
if not exist "node_modules\.pnpm" if exist "node_modules\" set REINSTALL_BACKEND=1

if %REINSTALL_BACKEND%==1 (
    if exist "node_modules\" (
        echo    - Limpiando instalacion anterior...
        rmdir /s /q "node_modules"
    )
    echo    - Instalando dependencias del backend con pnpm...
    call pnpm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Fallo al instalar dependencias del backend
        pause
        exit /b 1
    )
) else (
    echo    - Dependencias del backend ya instaladas
)

echo.
echo [2/5] Verificando e instalando dependencias del FRONTEND...
cd ..\frontend

REM Verificar si node_modules existe y si package.json cambio
set REINSTALL_FRONTEND=0
if not exist "node_modules\" set REINSTALL_FRONTEND=1
if not exist "node_modules\.pnpm" if exist "node_modules\" set REINSTALL_FRONTEND=1

if %REINSTALL_FRONTEND%==1 (
    if exist "node_modules\" (
        echo    - Limpiando instalacion anterior...
        rmdir /s /q "node_modules"
    )
    echo    - Instalando dependencias del frontend con pnpm...
    call pnpm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Fallo al instalar dependencias del frontend
        pause
        exit /b 1
    )
) else (
    echo    - Dependencias del frontend ya instaladas
)

cd ..

echo.
echo [3/5] Iniciando BACKEND en puerto 4000...
cd backend
start "OPV Backend" cmd /k "pnpm run dev"
cd ..

echo    - Esperando a que el backend este listo...
timeout /t 8 /nobreak >nul

echo.
echo [4/5] Creando usuario administrador inicial...
curl -X POST http://localhost:4000/api/admin/seed >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo    - Usuario admin creado/actualizado correctamente
) else (
    echo    - ADVERTENCIA: No se pudo crear el usuario. El backend puede no estar listo.
    echo    - Puedes crear el usuario manualmente con: curl -X POST http://localhost:4000/api/admin/seed
)

echo.
echo [5/5] Iniciando FRONTEND en puerto 5173...
cd frontend
start "OPV Frontend" cmd /k "pnpm run dev"

cd ..

echo.
echo ========================================
echo   OPV Iniciado Correctamente
echo ========================================
echo.
echo   Backend:  http://localhost:4000
echo   Frontend: http://localhost:5173
echo.
echo   Usuario: juan@admin.com
echo   Password: ocean12345
echo.
echo Presione cualquier tecla para cerrar esta ventana...
echo (El backend y frontend seguiran ejecutandose)
pause >nul
