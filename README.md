# Cats App - Arquitectura Híbrida 🐱

Este proyecto implementa una arquitectura de micro-frontends híbrida, utilizando **Angular** como aplicación anfitriona (Host) y **React** como micro-aplicación para vistas específicas, integradas mediante **Iframes** con sincronización de autenticación.

## 🏗️ Arquitectura del Sistema

### Host (Angular)
- **Puerto**: `4200`
- **Responsabilidad**:
  - Manejo de la sesión de usuario y autenticación (`AuthService`).
  - Navegación principal (`Navbar`).
  - Vistas de Razas (`BreedList`, `BreedTable`).
  - Wrapper para componentes de React (`ProfileComponent`, `RegisterComponent`).

### Microfrontend (React)
- **Puerto**: `3000`
- **Responsabilidad**:
  - Vista de Registro de Usuario (`/register`).
  - Vista de Perfil de Usuario (`/profile`).

## 🔄 Integración (Iframe + postMessage)

Para asegurar que el usuario permanezca dentro del "Shell" de Angular y comparta la sesión, se utiliza la siguiente estrategia:

1.  **Host Wrapper**: Angular tiene componentes (`ProfileComponent`, `RegisterComponent`) que renderizan un `<iframe>` apuntando al puerto `3000`.
2.  **Handshake de Autenticación**:
    - **Paso 1**: React carga y envía un mensaje `PROFILE_READY` al padre (Angular).
    - **Paso 2**: Angular escucha el mensaje. Si el usuario está logueado, responde con un mensaje `AUTH_SYNC` que contiene el token/usuario.
    - **Paso 3**: React recibe el usuario, lo guarda en su estado y renderiza la vista protegida.

Esto evita problemas de Cross-Origin con `localStorage` y "race conditions" durante la carga.

## 🚀 Cómo Ejecutar

El proyecto puede ejecutarse fácilmente utilizando Docker o de manera local para desarrollo.

### 🐳 Opción 1: Docker (Recomendado)

Si tienes Docker instalado, ejecuta todo el ecosistema con un solo comando desde la raíz del proyecto:

```bash
docker-compose up --build
```

Esto levantará automáticamente:
- **Host (Angular)**: [http://localhost:4200](http://localhost:4200)
- **Micro (React)**: [http://localhost:3000](http://localhost:3000)

### 💻 Opción 2: Desarrollo Local

Si prefieres ejecutarlo manualmente, necesitas dos terminales separadas:

#### Terminal 1: Angular (Host)
```bash
# Instalar dependencias (si es la primera vez)
npm install

# Ejecutar
ng serve
```
Acceso: [http://localhost:4200](http://localhost:4200)

#### Terminal 2: React (Microfrontend)
```bash
cd react-micro

# Instalar dependencias (si es la primera vez)
npm install

# Ejecutar
npm start
```
Acceso: [http://localhost:3000](http://localhost:3000) (Normalmente accedido vía Iframe)

## 📂 Funcionalidades

### Vistas Angular
- **/breeds**: Buscador y visualizador de razas con carrusel.
- **/breeds-table**: Tabla con filtro de búsqueda.
- **/login**: Formulario de inicio de sesión.
- **/register**: Wrapper para el micro-frontend de registro.
- **/profile**: Wrapper para el micro-frontend de perfil.

### Vistas React
- **/register**: Formulario de registro. Redirecciona al Login de Angular tras éxito.
- **/profile**: Vista protegida del usuario actual.

---
