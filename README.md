# Restaurant API Backend

Backend API para sistema de restaurante con autenticación JWT y gestión de usuarios.

## 📋 Características

- ✅ Autenticación con JWT
- ✅ Validación de contraseñas con bcrypt
- ✅ Conexión a MySQL con pool de conexiones
- ✅ Middleware de seguridad (Helmet, CORS)
- ✅ Rate limiting para prevenir ataques
- ✅ Manejo centralizado de errores
- ✅ Logging de requests
- ✅ Configuración PM2 para producción
- ✅ Watch mode con auto-restart

## 🚀 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env` y configura tus valores:

```bash
copy .env.example .env
```

Edita `.env` con tus credenciales de base de datos:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=bdaaaa
JWT_SECRET=tu_clave_secreta_segura
```

### 3. Crear la base de datos

Ejecuta el script SQL proporcionado (`bdaaaa.sql`) en tu servidor MySQL.

## 🏃 Ejecutar el proyecto

### Modo desarrollo (con nodemon)

```bash
npm run dev
```

### Modo producción (Node.js directo)

```bash
npm start
```

## 🔧 PM2 - Gestor de procesos

### Instalar PM2 globalmente

```bash
npm install -g pm2
```

### Comandos PM2

#### Iniciar la aplicación con PM2

```bash
npm run pm2:start
```

O directamente:

```bash
pm2 start ecosystem.config.js
```

#### Ver estado de procesos

```bash
pm2 status
```

#### Ver logs en tiempo real

```bash
npm run pm2:logs
```

O:

```bash
pm2 logs backend
```

#### Reiniciar la aplicación

```bash
npm run pm2:restart
```

#### Detener la aplicación

```bash
npm run pm2:stop
```

#### Eliminar de PM2

```bash
npm run pm2:delete
```

#### Modo producción

```bash
pm2 start ecosystem.config.js --env production
```

### Auto-inicio con el sistema

Para que PM2 inicie automáticamente al arrancar el sistema:

```bash
pm2 startup
pm2 save
```

## 📡 Endpoints API

### Health Check

```http
GET /api/health
```

### Autenticación

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "carlos.admin@rest.com",
  "password": "tu_contraseña"
}
```

**Respuesta exitosa:**

```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "user": {
      "id": 1,
      "nombre": "Carlos",
      "apellido": "Mendoza",
      "email": "carlos.admin@rest.com",
      "rol": {
        "id": 101,
        "nombre": "Administrador",
        "descripcion": "Acceso completo al sistema"
      }
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

#### Verificar Token

```http
GET /api/auth/verify
Authorization: Bearer {token}
```

#### Logout

```http
POST /api/auth/logout
Authorization: Bearer {token}
```

## 🗂️ Estructura del proyecto

```
backend/
├── app.js                      # Archivo principal
├── ecosystem.config.js         # Configuración PM2
├── package.json               # Dependencias
├── .env                       # Variables de entorno (no subir a git)
├── .env.example              # Plantilla de variables
├── .gitignore                # Archivos ignorados por git
├── logs/                     # Logs de PM2 (auto-creado)
└── src/
    ├── config/
    │   └── database.js       # Configuración MySQL
    ├── controllers/
    │   └── authController.js # Lógica de autenticación
    ├── routes/
    │   ├── index.js         # Router principal
    │   └── auth.js          # Rutas de autenticación
    ├── middleware/
    │   ├── auth.js          # Middleware de autenticación JWT
    │   ├── errorHandler.js  # Manejo de errores
    │   ├── logger.js        # Logger de requests
    │   └── rateLimiter.js   # Rate limiting
    └── utils/
        └── helpers.js       # Funciones utilitarias
```

## 🔐 Seguridad

- Las contraseñas se comparan usando bcrypt
- JWT para autenticación stateless
- Helmet para headers de seguridad
- CORS configurado
- Rate limiting en rutas sensibles
- Validación de inputs con express-validator

## 📝 Notas importantes

### Usuarios de prueba en la base de datos

Según el SQL proporcionado, estos son algunos usuarios disponibles:

- Email: `carlos.admin@rest.com` - Rol: Administrador
- Email: `sofia.mesera@rest.com` - Rol: Mesero
- Email: `elena.caja@rest.com` - Rol: Cajero

**NOTA:** Las contraseñas están hasheadas en la BD. Necesitarás hashear tus contraseñas o crear un script para insertar usuarios con contraseñas hasheadas.

### Crear contraseña hasheada (ejemplo en Node.js)

```javascript
const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log('Hash:', hash);
};

hashPassword('mi_contraseña');
```

## 🛠️ Tecnologías utilizadas

- **Node.js** - Runtime
- **Express** - Framework web
- **MySQL** - Base de datos
- **bcrypt** - Hashing de contraseñas
- **jsonwebtoken** - Autenticación JWT
- **PM2** - Gestor de procesos
- **helmet** - Seguridad HTTP
- **cors** - CORS
- **morgan** - Logger
- **express-validator** - Validación

## 📄 Licencia

ISC