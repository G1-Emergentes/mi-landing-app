# 🌿 Mirage by ReWear - Landing Page App

Landing page oficial de **Mirage by ReWear**, diseñada para presentar las funcionalidades de la plataforma, el equipo de trabajo y gestionar el formulario de contacto para comercios B2B.

---

## 🛠️ Tecnologías y Arquitectura

* **Frontend:** [Angular 22](https://angular.dev/) + [Tailwind CSS 4](https://tailwindcss.com/) + TypeScript
* **Backend:** [Node.js](https://nodejs.org/) + [Express 5](https://expressjs.com/) + TypeScript
* **ORM:** [Prisma](https://www.prisma.io/)
* **Base de Datos:** [Neon PostgreSQL](https://neon.tech/) (Serverless Postgres)
* **Despliegue recomendado:** [Render](https://render.com/) (Backend Web Service + Frontend Static Site)

---

## 📁 Estructura del Proyecto

```text
mi-landing-app/
├── backend/                  # Servidor API REST en Node.js + Express + Prisma
│   ├── prisma/               # Schema y migraciones de la base de datos
│   ├── src/                  # Controladores, modelos y rutas de la API
│   ├── .env.example          # Plantilla de variables de entorno
│   └── package.json
├── frontend/                 # Aplicación cliente Angular SPA
│   ├── src/
│   │   ├── app/              # Componentes, servicios y modelos de Angular
│   │   └── environments/     # Configuración para local y producción
│   └── package.json
├── .gitignore                # Archivos y carpetas ignorados por Git
└── README.md                 # Documentación del proyecto
```

---

## ⚙️ Variables de Entorno (`.env`)

> ⚠️ **IMPORTANTE DE SEGURIDAD:** Nunca subas tus archivos `.env` a GitHub. Ya están incluidos en el `.gitignore`.

En la carpeta `backend/` debes tener un archivo `.env` (puedes guiarte de `backend/.env.example`):

```env
# Puerto del servidor backend (por defecto 3000)
PORT=3000

# Cadena de conexión de tu base de datos en Neon
DATABASE_URL="postgresql://usuario:password@ep-ejemplo.us-east-2.aws.neon.tech/neondb?sslmode=require"
```

---

## 💻 Ejecución en Entorno Local

### 1. Iniciar el Backend

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

El backend se iniciará en `http://localhost:3000`. Puedes verificar su estado en `http://localhost:3000/api/health`.

### 2. Iniciar el Frontend

En otra terminal:

```bash
cd frontend
npm install
npm start
```

Abre tu navegador en `http://localhost:4200`.

### Guía de la API para tiendas

En **Para tiendas**, el enlace **Documentación de la API** apunta al [gateway local](http://127.0.0.1:8088/docs). Para habilitarlo en producción, asigna la URL HTTPS pública de `/docs` a `storeDocsUrl` en `frontend/src/environments/environment.ts` antes de compilar. Usa el origen del API Gateway de Mirage, distinto al backend de formularios de la landing.

## Avisos de alianzas en Discord con n8n

Al guardar una solicitud en `POST /api/contacts`, el backend envía a n8n el ID de la solicitud, el nombre de la tienda y la fecha. n8n publica el ID y la tienda en un canal de Discord. La landing confirma el registro en Neon aunque el aviso falle. Las solicitudes registradas mientras n8n no esté disponible no se reenvían automáticamente.

1. Desde la raíz de la landing, ejecuta `docker compose -f n8n/compose.yaml up -d` y abre [n8n](http://localhost:5678). Crea la cuenta de administrador de la instancia local si es la primera vez.
2. Crea un workflow e importa `n8n/store-contact.workflow.json` desde el menú del editor. En el nodo **Solicitud guardada**, crea una credencial **Header Auth** con nombre de encabezado `X-Mirage-Webhook-Token` y un secreto aleatorio. Usa ese mismo secreto en el backend.
3. En un canal privado de Discord, crea un webhook desde **Editar canal → Integraciones → Webhooks**. En el nodo **Avisar al equipo**, crea una credencial de tipo **Discord Webhook** y pega allí la URL de Discord.
4. Publica el workflow. Copia la **Production URL** del nodo de entrada en `N8N_STORE_CONTACT_WEBHOOK_URL` y el secreto del paso 2 en `N8N_STORE_CONTACT_WEBHOOK_TOKEN`, dentro de `backend/.env`. Reinicia el backend. Para probar el formulario, usa una tienda ficticia y revisa el canal y la pestaña **Executions** en n8n.

Para la demo, corre el backend y n8n en el mismo equipo. Si el backend está desplegado en otro servidor, configura un webhook HTTPS de n8n accesible desde allá. Las dos credenciales se configuran fuera de Git y n8n guarda su estado local en el volumen de Docker.

---

## 🚀 Guía de Despliegue en Render + Neon

Dado que tu base de datos **ya está activa en Neon**, sigue estos pasos para desplegar en Render:

### Paso 1: Subir el proyecto a GitHub

Desde la carpeta raíz del proyecto (`mi-landing-app`):

```bash
# 1. Inicializar repositorio Git en esta carpeta (si no está inicializado)
git init

# 2. Agregar los archivos al commit
git add .

# 3. Crear el primer commit
git commit -m "feat: setup landing page with angular, express and prisma"

# 4. Vincular a tu repositorio de GitHub (crea uno nuevo en github.com)
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git

# 5. Subir los cambios
git push -u origin main
```

---

### Paso 2: Desplegar el Backend en Render (Web Service)

1. Ve a [dashboard.render.com](https://dashboard.render.com/) e inicia sesión.
2. Haz clic en **New +** > **Web Service**.
3. Conecta tu repositorio de GitHub.
4. Configura los siguientes campos:
   * **Name:** `mirage-landing-api` (o el nombre que prefieras)
   * **Root Directory:** `backend`
   * **Runtime:** `Node`
   * **Build Command:** `npm install && npm run build`
   * **Start Command:** `npm start`
   * **Instance Type:** `Free`
5. En la sección **Environment Variables**, agrega:
   * `DATABASE_URL`: Pega la URL de tu base de datos en **Neon**.
6. Haz clic en **Create Web Service**.
7. Una vez desplegado, copia la URL que te asigna Render (ejemplo: `https://mirage-landing-api.onrender.com`).

---

### Paso 3: Conectar el Frontend con la URL del Backend

1. Abre el archivo `frontend/src/environments/environment.ts`.
2. Actualiza la propiedad `apiUrl` con la URL de tu backend desplegado en Render:
   ```typescript
   export const environment = {
     production: true,
     apiUrl: 'https://mirage-landing-api.onrender.com/api',
   };
   ```
3. Guarda el archivo, haz commit y sube los cambios a GitHub:
   ```bash
   git add frontend/src/environments/environment.ts
   git commit -m "chore: update production API URL"
   git push
   ```

---

### Paso 4: Desplegar el Frontend en Render (Static Site)

1. En Render, haz clic en **New +** > **Static Site**.
2. Conecta el mismo repositorio de GitHub.
3. Configura los siguientes campos:
   * **Name:** `mirage-landing`
   * **Root Directory:** `frontend`
   * **Build Command:** `npm install && npm run build`
   * **Publish Directory:** `dist/frontend/browser`
4. En la pestaña **Redirects/Rewrites** (en la configuración del Static Site):
   * **Source:** `/*`
   * **Destination:** `/index.html`
   * **Action:** `Rewrite`
5. Haz clic en **Create Static Site**.

¡Listo! Tu landing page estará 100% en vivo y conectada a tu base de datos en Neon. 🎉

