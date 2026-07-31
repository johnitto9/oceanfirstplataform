# Estado del Proyecto OPV (Versión 2) - Migración a Backend + Postgres

**Fecha:** 26 de Noviembre de 2025
**Estado:** En Desarrollo

## 1. Resumen de Cambios
Se ha iniciado la migración del sistema OPV (Delify Payment Validator) de una arquitectura puramente frontend (Vite + LocalStorage) a una arquitectura Cliente-Servidor completa con persistencia en base de datos Postgres.

### Objetivos Principales
1.  **Persistencia Robusta:** Reemplazar `localStorage` por una base de datos Postgres alojada en Aiven.
2.  **Autenticación:** Implementar un sistema de login real (Email/Password) con JWT en cookies HttpOnly, abandonando la autenticación simulada.
3.  **Mejoras en UX:** Permitir subida acumulativa de archivos (mezcla de PDF/JPG) sin reemplazar la selección anterior.
4.  **Enriquecimiento de Datos:** Extraer y persistir el número de "Cuenta" del cliente desde el reporte de deuda.

## 2. Nueva Arquitectura del Repositorio

El proyecto se ha reestructurado en dos directorios principales en la raíz:

*   **`frontend/`**: Contiene toda la aplicación React/Vite.
    *   Mueve: `components/`, `services/`, `utils/`, `App.tsx`, `main.tsx`, configuraciones de Vite y TS.
    *   Mantiene `.env.local` para la clave de API de Gemini.
*   **`backend/`**: Nueva aplicación Node.js/Express.
    *   Maneja la conexión a la base de datos, autenticación y endpoints de la API.
    *   Contiene migraciones y lógica de negocio del servidor.
*   **`docs/`**: Documentación del proyecto.

## 3. Base de Datos (Postgres en Aiven)

Se ha definido y configurado el esquema inicial en `backend/src/db.js`.

### Tablas Implementadas
*   **`users`**: Almacena credenciales de administradores (Email, Hash de contraseña).
*   **`validation_sessions`**: Registra las sesiones de validación (ID, código legible `S00001`, resumen JSON).
*   **`operations`**: Almacena cada transacción individual validada.
    *   Campos clave: `id_opv`, `monto`, `estado`, `cliente_identificado`, `cuenta_cliente` (NUEVO), `statement_file_id` (FK).
*   **`files`**: Almacena los archivos binarios (Comprobantes, Extractos, Reportes).
    *   Usa columna `BYTEA` para almacenamiento directo del contenido del archivo.

## 4. Autenticación y Seguridad

*   **Sistema:** JWT (JSON Web Tokens).
*   **Transporte:** Cookies `HttpOnly` para prevenir ataques XSS (el frontend no accede al token).
*   **Middleware:** `backend/src/middleware/auth.js` protege las rutas privadas.
*   **Usuario Inicial:** Se sembrará `juan@admin.com` con contraseña segura.

## 5. Funcionalidades Pendientes de Implementación (En Cola)

### Backend (Express)
- [ ] Finalizar `src/index.js` y definir rutas (`/api/auth/login`, `/api/sessions`, `/api/files`).
- [ ] Script de seed para crear el usuario administrador inicial.

### Frontend (React)
- [ ] **Adaptador de API:** Reemplazar `utils/storageService.ts` para que use `fetch` contra el backend en lugar de IndexedDB.
- [ ] **Mejora Uploader (`FileUpload.tsx`):**
    -   Implementar lógica `append` en lugar de `replace` al arrastrar archivos.
    -   Permitir mezcla de tipos (ej. subir 1 PDF y luego 2 JPGs).
- [ ] **Extracción de Cuenta:**
    -   Modificar lógica de `Home.tsx` o `geminiService.ts` para leer la columna "Cuenta" del Excel/CSV.
    -   Inyectar este dato en el payload que se envía a la DB.
- [ ] **Visualización:** Mostrar "Cuenta" al lado del nombre del cliente en `ResultDisplay`.

## 6. Configuración Requerida

### Variables de Entorno Backend (`backend/.env`)
```ini
PORT=4000
DATABASE_URL=postgres://avnadmin:password@host:port/defaultdb?sslmode=require
JWT_SECRET=secreto_seguro
ADMIN_EMAIL=juan@admin.com
```

### Variables de Entorno Frontend (`frontend/.env.local`)
```ini
VITE_API_URL=http://localhost:4000/api
GEMINI_API_KEY=AIzaSy...
```
