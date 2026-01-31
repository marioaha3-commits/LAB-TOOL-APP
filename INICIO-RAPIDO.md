# 🚀 GUÍA RÁPIDA DE INICIO

## ⚡ Instalación Rápida (5 minutos)

### Paso 1: Instalar Node.js
1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo las instrucciones

### Paso 2: Preparar el proyecto
1. Descarga/descomprime todos los archivos en una carpeta
2. Abre una terminal/símbolo del sistema en esa carpeta
3. Ejecuta: `npm install`

### Paso 3: Iniciar el servidor
Ejecuta: `npm start`

Verás este mensaje:
```
🚀 Servidor corriendo en http://localhost:3000
📝 Formulario de usuario: http://localhost:3000/usuario
👩‍💼 Panel de administración: http://localhost:3000/admin
```

### Paso 4: ¡Listo! Ahora puedes:

**Usuarios:** Abrir http://localhost:3000/usuario.html
**Encargada:** Abrir http://localhost:3000/admin.html

---

## 🌐 Para Publicar en Internet

### Opción más fácil: Railway (GRATIS)

1. Crea una cuenta en https://railway.app
2. Crea un nuevo proyecto
3. Sube tu código o conecta GitHub
4. Railway lo desplegará automáticamente
5. Te dará una URL como: `https://tu-proyecto.railway.app`

**Enlaces finales:**
- Usuarios: `https://tu-proyecto.railway.app/usuario.html`
- Admin: `https://tu-proyecto.railway.app/admin.html`

### Otras opciones:
- **Render**: https://render.com (gratis)
- **Heroku**: https://heroku.com (gratis con límites)
- **Vercel**: https://vercel.com (gratis)

---

## 📱 Acceso desde otros dispositivos en tu red local

1. Encuentra tu IP local:
   - **Windows**: Abre CMD y escribe `ipconfig`
   - **Mac/Linux**: Abre Terminal y escribe `ifconfig` o `ip addr`
   - Busca algo como: `192.168.1.100`

2. Los demás dispositivos pueden acceder con:
   - `http://192.168.1.100:3000/usuario.html`
   - `http://192.168.1.100:3000/admin.html`

---

## 🔧 Comandos útiles

```bash
# Iniciar servidor
npm start

# Iniciar con reinicio automático (para desarrollo)
npm run dev

# Detener servidor
Ctrl + C (en la terminal)
```

---

## ❓ Solución de Problemas

**"npm no se reconoce como comando"**
→ Necesitas instalar Node.js primero

**"Error: Cannot find module 'express'"**
→ Ejecuta `npm install`

**"Puerto 3000 ya en uso"**
→ Cierra otras aplicaciones o cambia el puerto en server.js

**No puedo acceder desde otro dispositivo**
→ Verifica que el firewall no esté bloqueando el puerto 3000

---

## 📞 ¿Necesitas ayuda?

1. Lee el README.md completo
2. Verifica que Node.js esté instalado: `node --version`
3. Verifica que npm esté instalado: `npm --version`

---

## 🎉 ¡Todo listo!

Tu sistema de préstamo de equipos está funcionando. Las reservas se actualizarán automáticamente en tiempo real gracias a Socket.IO.
