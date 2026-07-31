# Guía de Instalación y Ejecución (OPV v2)

Esta guía describe cómo levantar el entorno de desarrollo para la nueva arquitectura Cliente-Servidor de OPV.

## Prerrequisitos
*   **Node.js** (v18 o superior)
*   **NPM** (incluido con Node.js)
*   **PostgreSQL** (Contenedor interno oceanplatform-oceanpostgres-iujlaj)

## Estructura del Proyecto
El repositorio está dividido en dos partes:
*   `/frontend`: Aplicación React (Vite).
*   `/backend`: Servidor Express API.

---

## 1. Configuración del Backend

1.  **Navegar al directorio:**
    ```bash
    cd backend
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno:**
    Crea un archivo `.env` en la carpeta `backend/` basado en `.env.example`:
    ```ini
    PORT=4000
    DATABASE_URL="postgresql://ocean_user:Flor2020.@oceanplatform-oceanpostgres-iujlaj:5432/ocean_db"
    JWT_SECRET="tu_secreto_super_seguro"
    ADMIN_EMAIL="juan@admin.com"
    ADMIN_PASSWORD="ocean12345"
    ```
    *Esta es la URL de conexión a la base de datos PostgreSQL interna del proyecto.*

4.  **Iniciar el Servidor:**
    ```bash
    npm run dev
    ```
    El servidor iniciará en `http://localhost:4000` y ejecutará las migraciones de base de datos automáticamente al arrancar.

---

## 2. Configuración del Frontend

1.  **Navegar al directorio:**
    ```bash
    cd frontend
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno:**
    Asegúrate de que el archivo `.env.local` exista en `frontend/` y tenga las siguientes claves:
    ```ini
    VITE_API_URL=http://localhost:4000/api
    GEMINI_API_KEY="AIzaSy..." 
    ```
    *(La API Key de Gemini ya la configuraste previamente).*

4.  **Iniciar el Cliente:**
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:5173`.

---

## 3. Verificación
1.  Abre `http://localhost:5173` en tu navegador.
2.  Intenta iniciar sesión con `juan@admin.com` / `ocean12345`.
    *   *Nota: Asegúrate de que el backend haya creado el usuario seed (esto se implementará en el próximo paso).*
