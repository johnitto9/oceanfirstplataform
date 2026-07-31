@echo off
setlocal enabledelayedexpansion
echo ========================================
echo   DELIFY PLATFORM - Sistema Unificado
echo   WebStore + OPV + Dashboard Admin
echo ========================================
echo.

REM ============================================================
REM  0) Requisitos: Node y pnpm
REM ============================================================
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js no esta instalado. Instalalo desde https://nodejs.org/
    pause
    exit /b 1
)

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

REM ============================================================
REM  1) Bootstrap de archivos .env (si no existen)
REM ============================================================
echo.
echo ========================================
echo   PREPARANDO VARIABLES DE ENTORNO
echo ========================================
echo.

if not exist "opv\backend\.env" (
    echo [env] Creando opv\backend\.env con valores locales por defecto...
    > "opv\backend\.env" echo PORT=4000
    >> "opv\backend\.env" echo NODE_ENV=development
    >> "opv\backend\.env" echo DATABASE_URL=postgresql://delify:delify@localhost:5432/delify_db
    >> "opv\backend\.env" echo JWT_SECRET=dev_only_no_usar_en_prod_cambiar
    >> "opv\backend\.env" echo ADMIN_EMAIL=juan@admin.com
    >> "opv\backend\.env" echo ADMIN_PASSWORD=ocean12345
    >> "opv\backend\.env" echo OCEAN_ADMIN_PASSWORD=oceanmayorista
    >> "opv\backend\.env" echo CORS_ORIGIN=http://localhost:3000
    >> "opv\backend\.env" echo FRONTEND_URL=http://localhost:3000
    echo    - Creado. Para PROD usar /secrets/backend.env.example ^(no estos valores^).
) else (
    echo [env] opv\backend\.env ya existe. OK.
)

if not exist "oceanwebstore\webstore\.env.local" (
    echo [env] Creando frontend .env.local desde .env.example...
    copy /Y "oceanwebstore\webstore\.env.example" "oceanwebstore\webstore\.env.local" >nul
    echo    - Creado. Completar OPENROUTER_API_KEY / NEXT_PUBLIC_GEMINI_API_KEY para IA.
) else (
    echo [env] frontend .env.local ya existe. OK.
)

REM ============================================================
REM  2) PostgreSQL local (el backend corre migraciones al arrancar)
REM ============================================================
echo.
echo ========================================
echo   VERIFICANDO POSTGRESQL LOCAL
echo ========================================
echo.

where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    docker ps --filter "name=delify-postgres" --format "{{.Names}}" | findstr /i "delify-postgres" >nul 2>nul
    if !ERRORLEVEL! EQU 0 (
        echo [db] Contenedor delify-postgres ya esta corriendo. OK.
    ) else (
        docker ps -a --filter "name=delify-postgres" --format "{{.Names}}" | findstr /i "delify-postgres" >nul 2>nul
        if !ERRORLEVEL! EQU 0 (
            echo [db] Iniciando contenedor delify-postgres existente...
            docker start delify-postgres >nul
        ) else (
            echo [db] Creando contenedor delify-postgres ^(postgres:16^)...
            docker run -d --name delify-postgres -e POSTGRES_USER=delify -e POSTGRES_PASSWORD=delify -e POSTGRES_DB=delify_db -p 5432:5432 postgres:16 >nul
        )
        echo    - Esperando a que Postgres acepte conexiones...
        timeout /t 6 /nobreak >nul
    )
) else (
    echo [db] Docker no encontrado.
    echo      El backend OPV necesita un PostgreSQL en localhost:5432
    echo      con credenciales delify/delify y base delify_db
    echo      ^(o edita opv\backend\.env con tu propia DATABASE_URL^).
    echo      Sin base de datos, el backend no arrancara.
    echo.
    pause
)

REM ============================================================
REM  3) Backend OPV
REM ============================================================
echo.
echo ========================================
echo   INICIANDO BACKEND OPV
echo ========================================
echo.

echo [1/4] Verificando dependencias del BACKEND OPV...
cd opv\backend

set REINSTALL_BACKEND=0
if not exist "node_modules\" set REINSTALL_BACKEND=1
if not exist "node_modules\.pnpm" if exist "node_modules\" set REINSTALL_BACKEND=1

if !REINSTALL_BACKEND!==1 (
    if exist "node_modules\" (
        echo    - Limpiando instalacion anterior...
        rmdir /s /q "node_modules"
    )
    echo    - Instalando dependencias del backend con pnpm...
    call pnpm install
    if !ERRORLEVEL! NEQ 0 (
        echo ERROR: Fallo al instalar dependencias del backend
        pause
        exit /b 1
    )
) else (
    echo    - Dependencias del backend ya instaladas
)

echo.
echo [2/4] Iniciando BACKEND OPV en puerto 4000...
start "Delify Backend (OPV)" cmd /k "pnpm run dev"
cd ..\..

echo    - Esperando a que el backend este listo...
timeout /t 8 /nobreak >nul

echo.
echo [3/4] Sembrando usuarios administradores...
curl -X POST http://localhost:4000/api/admin/seed >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo    - Usuarios admin creados/actualizados correctamente
) else (
    echo    - ADVERTENCIA: no se pudo sembrar. El backend puede no estar listo o falta la DB.
    echo    - Reintentar manualmente: curl -X POST http://localhost:4000/api/admin/seed
)

REM ============================================================
REM  4) Frontend Delify WebStore
REM ============================================================
echo.
echo ========================================
echo   INICIANDO FRONTEND DELIFY WEBSTORE
echo ========================================
echo.

echo [4/4] Verificando dependencias del FRONTEND...
cd oceanwebstore\webstore

set REINSTALL_FRONTEND=0
if not exist "node_modules\" set REINSTALL_FRONTEND=1
if not exist "node_modules\.pnpm" if exist "node_modules\" set REINSTALL_FRONTEND=1

if !REINSTALL_FRONTEND!==1 (
    if exist "node_modules\" (
        echo    - Limpiando instalacion anterior...
        rmdir /s /q "node_modules"
    )
    echo    - Instalando dependencias del frontend con pnpm...
    call pnpm install
    if !ERRORLEVEL! NEQ 0 (
        echo ERROR: Fallo al instalar dependencias del frontend
        pause
        exit /b 1
    )
) else (
    echo    - Dependencias del frontend ya instaladas
)

echo.
echo    - Iniciando Delify WebStore (Next.js con Turbopack)...
start "Delify WebStore" cmd /k "pnpm run dev"
cd ..\..

echo.
echo    - Esperando a que el frontend este listo...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   DELIFY PLATFORM INICIADO CORRECTAMENTE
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
echo   === CREDENCIALES ADMIN (solo local/demo) ===
echo   Email:    juan@admin.com   ^| Password: ocean12345
echo   Email:    ocean@admin.com  ^| Password: oceanmayorista
echo   ^(En prod usar contrasenas fuertes via /secrets - ver /doc^)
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
