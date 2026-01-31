# Sistema de Préstamo de Equipos de Laboratorio

Sistema web en tiempo real para gestionar reservas de equipos de laboratorio con actualizaciones instantáneas.

## 🚀 Características

- ✅ **Reservas en línea**: Los usuarios pueden reservar equipos desde cualquier dispositivo
- 🔄 **Tiempo Real**: Las reservas se actualizan instantáneamente en el panel de administración
- 📅 **Validación automática**: Previene reservas duplicadas del mismo equipo en el mismo horario
- 👩‍💼 **Panel de administración**: La encargada puede ver y gestionar todas las reservas
- 📊 **Estadísticas en vivo**: Total de reservas, reservas del día, equipos en uso, usuarios activos
- 🔍 **Filtros**: Por fecha y por equipo
- 📱 **Responsive**: Funciona en computadoras, tablets y móviles

## 📋 Requisitos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## 🔧 Instalación

### 1. Descargar Node.js
Si no tienes Node.js instalado, descárgalo desde: https://nodejs.org/

### 2. Instalar dependencias
Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto instalará:
- Express (servidor web)
- Socket.IO (comunicación en tiempo real)

## ▶️ Uso

### Iniciar el servidor

```bash
npm start
```

O para desarrollo con reinicio automático:

```bash
npm run dev
```

El servidor se iniciará en http://localhost:3000

### Acceder a la aplicación

**Para usuarios (estudiantes/investigadores):**
- Abrir: http://localhost:3000/usuario.html
- O acceder desde cualquier dispositivo en la misma red: http://[IP-DEL-SERVIDOR]:3000/usuario.html

**Para la encargada del laboratorio:**
- Abrir: http://localhost:3000/admin.html
- O acceder desde cualquier dispositivo: http://[IP-DEL-SERVIDOR]:3000/admin.html

## 🌐 Despliegue en Internet

### Opción 1: Heroku (Gratis/Pago)

1. Crear cuenta en https://heroku.com
2. Instalar Heroku CLI
3. En la terminal:

```bash
heroku login
heroku create nombre-de-tu-app
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### Opción 2: Railway (Muy fácil)

1. Crear cuenta en https://railway.app
2. Conectar tu repositorio de GitHub
3. Railway detectará automáticamente Node.js y lo desplegará

### Opción 3: Render (Gratis)

1. Crear cuenta en https://render.com
2. Crear un nuevo "Web Service"
3. Conectar tu repositorio
4. Configurar:
   - Build Command: `npm install`
   - Start Command: `npm start`

### Opción 4: Tu propio servidor VPS

1. Contratar un VPS (DigitalOcean, Linode, AWS, etc.)
2. Instalar Node.js en el servidor
3. Subir los archivos con FTP o Git
4. Instalar dependencias: `npm install`
5. Usar PM2 para mantener el servidor activo:

```bash
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

6. Configurar nginx o Apache como proxy reverso (opcional pero recomendado)

## 📱 Compartir el enlace

Una vez desplegado, obtendrás una URL como:
- `https://tu-app.herokuapp.com/usuario.html` (para usuarios)
- `https://tu-app.herokuapp.com/admin.html` (para administración)

Comparte el enlace de usuario con los estudiantes/investigadores y guarda el enlace de admin para la encargada.

## 🔒 Seguridad

Para un entorno de producción, considera:

1. **Agregar autenticación** al panel de administración
2. **Usar HTTPS** (obligatorio en Heroku, Railway, Render)
3. **Variables de entorno** para configuración sensible
4. **Base de datos real** (MongoDB, PostgreSQL) en lugar de almacenamiento en memoria

## 🗄️ Base de Datos (Opcional)

El sistema actual guarda los datos en memoria. Para persistencia real:

### Con MongoDB:

```bash
npm install mongoose
```

Actualizar `server.js` para conectar a MongoDB Atlas (gratis) o una instancia local.

### Con PostgreSQL:

```bash
npm install pg
```

## 📞 Soporte

Para problemas o preguntas sobre el código, revisa la documentación de:
- Express: https://expressjs.com/
- Socket.IO: https://socket.io/

## 📄 Licencia

ISC

## 🎯 Equipos Disponibles

El sistema incluye los siguientes equipos:
- Microscopio Óptico
- Microscopio Electrónico
- Centrifugadora
- Espectrofotómetro
- Autoclave
- Balanza Analítica
- PCR (Termociclador)
- Campana de Flujo Laminar
- pH-metro
- Incubadora

Para agregar más equipos, edita los archivos `public/usuario.html` y `public/admin.html` en la sección de `<select>`.
