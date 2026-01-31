# 🔧 SOLUCIÓN AL ERROR "Cannot GET"

## ¿Por qué aparece este error?

El error "Cannot GET /" significa que el servidor Node.js está corriendo, pero no encuentra las páginas web. Esto puede pasar por varias razones:

---

## ✅ SOLUCIÓN PASO A PASO

### 1. Verifica la estructura de carpetas

Tu carpeta debe verse así:

```
📁 sistema-laboratorio/
  📄 server.js
  📄 package.json
  📄 README.md
  📁 public/
    📄 usuario.html
    📄 admin.html
```

**¡IMPORTANTE!** La carpeta `public` debe estar al mismo nivel que `server.js`

### 2. Detén el servidor si está corriendo

En la terminal donde está corriendo, presiona: `Ctrl + C`

### 3. Reinstala las dependencias

```bash
npm install
```

### 4. Inicia el servidor nuevamente

```bash
npm start
```

### 5. Abre la URL correcta

**❌ NO abras solo:** `http://localhost:3000`

**✅ Abre alguna de estas:**
- `http://localhost:3000/` (página de inicio)
- `http://localhost:3000/usuario.html` (formulario de reserva)
- `http://localhost:3000/admin.html` (panel de administración)

---

## 🔍 Diagnóstico del problema

### Problema 1: La carpeta public no existe
**Solución:** Crea la carpeta `public` y coloca los archivos `usuario.html` y `admin.html` dentro

### Problema 2: Los archivos están en el lugar equivocado
**Verifica que:**
- `usuario.html` está en `public/usuario.html`
- `admin.html` está en `public/admin.html`
- NO en la raíz del proyecto

### Problema 3: El puerto está ocupado
**Síntomas:** Error "EADDRINUSE" o "port 3000 already in use"

**Solución:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [número] /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

### Problema 4: Node.js no está instalado correctamente
**Verifica:**
```bash
node --version
npm --version
```

**Deberías ver algo como:**
```
v18.x.x
9.x.x
```

Si no aparece, reinstala Node.js desde: https://nodejs.org/

---

## 🚀 INICIO RÁPIDO (desde cero)

### Paso 1: Descomprimir el archivo ZIP
Extrae `sistema-laboratorio.zip` en una carpeta

### Paso 2: Abrir terminal en esa carpeta

**Windows:**
- Shift + Click derecho en la carpeta → "Abrir PowerShell aquí"

**Mac:**
- Botón derecho → Servicios → "Nueva ventana de Terminal aquí"

**Linux:**
- Click derecho → "Abrir terminal aquí"

### Paso 3: Instalar dependencias

```bash
npm install
```

**Espera a que termine** (puede tardar 1-2 minutos la primera vez)

### Paso 4: Iniciar servidor

```bash
npm start
```

**Verás:**
```
🚀 Servidor corriendo en http://localhost:3000
📝 Formulario de usuario: http://localhost:3000/usuario.html
👩‍💼 Panel de administración: http://localhost:3000/admin.html
```

### Paso 5: Abrir en el navegador

Abre tu navegador y ve a:
- **http://localhost:3000/** (página de bienvenida)

---

## 📱 Acceso desde otros dispositivos

### 1. Encontrar tu IP local

**Windows (CMD o PowerShell):**
```bash
ipconfig
```
Busca "IPv4 Address" → algo como `192.168.1.100`

**Mac/Linux:**
```bash
ifconfig
# o
ip addr show
```
Busca "inet" → algo como `192.168.1.100`

### 2. Compartir la URL

En otros dispositivos de la misma red, abre:
- `http://192.168.1.100:3000/usuario.html`
- `http://192.168.1.100:3000/admin.html`

(Reemplaza `192.168.1.100` con tu IP)

---

## 🐛 Otros errores comunes

### "npm no se reconoce como comando"
→ Instala Node.js: https://nodejs.org/

### "Cannot find module 'express'"
→ Ejecuta: `npm install`

### "Permission denied"
→ Ejecuta con permisos de administrador o usa `sudo` (Mac/Linux)

### El navegador dice "No se puede conectar"
→ Verifica que el servidor esté corriendo (debe mostrar el mensaje de inicio)

### Las reservas no se guardan
→ Esto es normal, el sistema actual guarda en memoria. Al reiniciar el servidor, se borran. Para persistencia real, necesitas agregar una base de datos.

---

## 🔥 COMANDO DE EMERGENCIA

Si nada funciona, ejecuta esto:

```bash
# Borra node_modules y reinstala todo
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## ✅ Checklist de verificación

Antes de pedir ayuda, verifica que:

- [ ] Node.js está instalado (`node --version` funciona)
- [ ] npm está instalado (`npm --version` funciona)
- [ ] La carpeta `public` existe
- [ ] Los archivos `usuario.html` y `admin.html` están dentro de `public/`
- [ ] Ejecutaste `npm install` sin errores
- [ ] El servidor muestra el mensaje de inicio
- [ ] Estás usando la URL completa (con `/usuario.html` o `/admin.html`)
- [ ] No hay otro programa usando el puerto 3000

---

## 📞 ¿Aún tienes problemas?

1. Toma una captura de pantalla del error completo
2. Comparte el resultado de:
   ```bash
   node --version
   npm --version
   ls -la
   ```
3. Indica qué URL estás intentando abrir

---

¡Con esto debería funcionar perfectamente! 🎉
