# FoodHub Frontend

Frontend de la aplicación FoodHub construido con React, TypeScript, Vite y Tailwind CSS.

## Características

- 🔐 Autenticación con JWT (Login y Registro)
- 🛍️ Gestión de Productos (listar, crear, editar, eliminar, buscar)
- 🏪 Visualización de Kioskos
- 📋 Consulta de Menús por día
- ⭐ Sistema de Reseñas para productos
- 🎨 Interfaz moderna con Tailwind CSS
- 📱 Diseño responsive

## Tecnologías

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de CSS
- **React Router** - Routing
- **React Hook Form** - Manejo de formularios
- **Axios** - Cliente HTTP
- **React Icons** - Iconos

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crea un archivo `.env` en la raíz del proyecto:
```
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Scripts

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## Estructura del Proyecto

```
src/
├── api/           # Servicios API
├── components/    # Componentes reutilizables
├── context/       # Contextos de React (Auth)
├── pages/         # Páginas principales
├── types/         # Tipos TypeScript
└── App.tsx        # Componente principal
```

## Funcionalidades por Rol

### Público (sin autenticación)
- Ver productos
- Ver kioskos
- Ver menús
- Ver reseñas

### Cliente
- Todas las funcionalidades públicas
- Crear productos
- Editar/eliminar sus propios productos
- Crear reseñas
- Editar/eliminar sus propias reseñas

### Kioskero
- Todas las funcionalidades públicas
- Editar productos
- Editar kioskos

### Admin
- Todas las funcionalidades anteriores
- Gestión completa de todas las entidades

## Notas

- Asegúrate de que el backend esté corriendo en `http://localhost:8080`
- El token JWT se almacena en `localStorage`
- Los permisos se validan en el backend según el rol del usuario
