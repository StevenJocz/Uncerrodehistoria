# Un Cerro de Historias

Sitio Next.js con publicaciones, exposiciones, ruta de café y administración de contenido en PostgreSQL.

## Desarrollo

Instala dependencias con `npm ci` y ejecuta `npm run dev`. Sin base de datos, el sitio público usa el contenido inicial; el administrador requiere PostgreSQL.

## Despliegue con Docker

Copia `.env.example` a `.env` y configura contraseñas únicas, un secreto aleatorio de al menos 32 caracteres y la URL pública. Conserva este archivo privado. El usuario de PostgreSQL debe poder crear bases de datos: la aplicación crea `PGDATABASE` si aún no existe e importa el contenido inicial una sola vez, sin sobrescribir ediciones posteriores.

Ejecuta `docker compose up -d --build`. Para usar la red existente de Nginx Proxy Manager, ejecuta `docker compose -f compose.yaml -f compose.server.yaml up -d --build`. El contenedor web es `cerro-historias-web`, puerto interno `3000`; la base de datos es `cerro-historias-db`. Los datos e imágenes cargadas se guardan en el volumen PostgreSQL `postgres_data`; realiza copias de seguridad antes de actualizar o eliminar volúmenes.

El administrador está en `/admin`. La cuenta inicial usa `ADMIN_USERNAME` y `ADMIN_PASSWORD`. La cookie segura exige HTTPS; solo para desarrollo local por HTTP se puede configurar `ADMIN_COOKIE_SECURE=false`. Configura el proxy para conservar el encabezado Host y transmitir `X-Forwarded-Proto`.

`SITE_NOINDEX=true` evita la indexación del dominio de pruebas. Al publicar en el dominio definitivo, actualiza `SITE_URL` y `SITE_NOINDEX` y reconstruye la imagen.

El administrador permite gestionar publicaciones, comparaciones, cafés, textos principales e imágenes cargadas. El diseño, los enlaces y algunos elementos fijos permanecen en el código.
