# Guía de Uso: Plantilla Base (Django + Next.js + Docker)

Esta es una plantilla genérica diseñada para iniciar proyectos rápidamente con un sistema de autenticación y administración ya integrado.

## Pasos para iniciar un nuevo proyecto

### 1. Clonación y Configuración Inicial
1. Copia el contenido de esta carpeta a tu nuevo directorio de proyecto.
2. Crea tu archivo de entorno:
   - Copia `.env.example` a `.env`
   - Configura las credenciales de base de datos en `.env`

### 2. Desarrollo en el Backend (Django)
1. **Modelos:** Define tus entidades en `backend/api/models.py`.
2. **Serializadores y Vistas:** Crea la lógica de tu API en `backend/api/serializers.py` y `backend/api/views.py`.
3. **URLs:** Registra tus nuevos endpoints en `backend/api/urls.py`.

### 3. Desarrollo en el Frontend (Next.js)
1. **Instalación:** Ejecuta `npm install` dentro de la carpeta `frontend` para habilitar el autocompletado en tu editor.
2. **Dashboard:** Personaliza la página principal en `src/app/dashboard/page.tsx`.
3. **Componentes:** Crea nuevos componentes en `src/components` (si los necesitas) y nuevas rutas en `src/app`.

### 4. Ejecución con Docker
Para levantar el proyecto completo:
- Ejecuta `start_app.bat` (Windows) o `./start_app.sh` (Linux/Mac).

### 5. Comandos Útiles (Dentro de Docker)
Una vez que los contenedores estén corriendo:

- **Crear migraciones:**
  `docker-compose exec api-be python manage.py makemigrations`
- **Aplicar migraciones:**
  `docker-compose exec api-be python manage.py migrate`
- **Inicializar base de datos (Crea usuario admin/admin123):**
  `docker-compose exec api-be python manage.py init_db`
- **Crear superusuario manualmente:**
  `docker-compose exec api-be python manage.py createsuperuser`

## Características Incluidas
- **Autenticación JWT:** Lista para usar en el frontend y backend.
- **Panel de Administración:** Gestión de usuarios integrada.
- **Registro de Auditoría:** Registro automático de inicios de sesión y acciones configurables.
- **Dark Mode:** Soporte nativo para modo oscuro y claro.
- **Diseño Responsivo:** Usando Tailwind CSS.
