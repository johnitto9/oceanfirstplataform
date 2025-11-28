@echo off
echo ========================================
echo   OCEAN PLATFORM - Sistema Unificado
echo   WebStore + OPV + Dashboard Admin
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

echo.
echo ========================================
echo   INICIANDO BACKEND OPV
echo ========================================
echo.

echo [1/4] Verificando e instalando dependencias del BACKEND OPV...
cd opv\backend

REM Verificar si node_modules existe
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
echo [2/4] Iniciando BACKEND OPV en puerto 4000...
start "Ocean Backend (OPV)" cmd /k "pnpm run dev"
cd ..\..

echo    - Esperando a que el backend este listo...
timeout /t 8 /nobreak >nul

echo.
echo [3/4] Creando usuario administrador inicial...
curl -X POST http://localhost:4000/api/admin/seed >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo    - Usuario admin creado/actualizado correctamente
) else (
    echo    - ADVERTENCIA: No se pudo crear el usuario. El backend puede no estar listo.
    echo    - Puedes crear el usuario manualmente con: curl -X POST http://localhost:4000/api/admin/seed
)

echo.
echo ========================================
echo   INICIANDO FRONTEND OCEAN WEBSTORE
echo ========================================
echo.

echo [4/4] Verificando e instalando dependencias del FRONTEND...
cd oceanwebstore\nextjs-commerce-main

REM Verificar si node_modules existe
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

echo.
echo    - Iniciando Ocean WebStore (Next.js con Turbopack)...
start "Ocean WebStore" cmd /k "pnpm run dev"
cd ..\..

echo.
echo    - Esperando a que el frontend este listo...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   OCEAN PLATFORM INICIADO CORRECTAMENTE
echo ========================================
echo.
echo   Backend OPV:      http://localhost:4000
echo   WebStore:         http://localhost:3000 (o siguiente puerto disponible)
echo.
echo   === RUTAS IMPORTANTES ===
echo   Inicio:           http://localhost:3000
echo   Mi Cuenta:        http://localhost:3000/account
echo   Dashboard Equipo: http://localhost:3000/account/team
echo   Sistema OPV:      http://localhost:3000/account/team/opv
echo.
echo   === CREDENCIALES ADMIN ===
echo   Email:    juan@admin.com
echo   Password: ocean12345
echo.
echo   Email:    ocean@admin.com
echo   Password: oceanmayorista
echo.
echo ========================================
echo   FUNCIONAMIENTO DEL SISTEMA
echo ========================================
echo.
echo   - Frontend comun (webstore) visible en http://localhost:3000
echo   - Click en "Mi Cuenta" (navbar) para acceder al login
echo   - Login con credenciales del equipo para dashboard admin
echo   - Dashboard muestra 6 modulos (solo OPV activo)
echo   - Click en OPV para acceder al sistema de validacion
echo.
echo   NOTA: El frontend se adapta automaticamente segun:
echo   - Usuario no autenticado = Webstore comun
echo   - Usuario autenticado (equipo) = Dashboard + OPV
echo.
echo ========================================
echo.
echo Presione cualquier tecla para cerrar esta ventana...
echo (El backend y frontend seguiran ejecutandose en sus ventanas)
pause >nul
