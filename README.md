# 🛒 Products SPA — Laboratorio 2

Aplicación **SPA (Single Page Application)** desarrollada con **React + Vite + TypeScript + TailwindCSS**, que permite **gestionar productos** utilizando la [FakeStore API](https://fakestoreapi.com).  

Incluye listado, búsqueda, paginación, creación, edición y eliminación con **UI optimista**.

---

## 🚀 Tecnologías utilizadas

- ⚛️ **React 19**
- ⚡ **Vite 7**
- 🟦 **TypeScript**
- 🎨 **TailwindCSS 4**
- 🔀 **React Router DOM**
- 🌐 **Fetch API** nativo para peticiones HTTP

---

## 📂 Estructura principal del proyecto


---

## ⚙️ Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/leotedd/laboratorio2.git
   cd laboratorio2
Instalar dependencias:

npm install


Ejecutar en modo desarrollo:

npm run dev


Abrir en el navegador:

http://localhost:5173
🛠️ Scripts disponibles

npm run dev → Inicia el servidor de desarrollo.

npm run build → Compila la aplicación en modo producción (carpeta dist/).

npm run preview → Sirve el build localmente para pruebas.

npm run lint → Ejecuta ESLint para verificar el código.

📌 Funcionalidades

📃 Pantalla principal (/)**:

Listado de productos con ID, Imagen, Título y Precio.

Botones para Editar (modal con formulario) y Eliminar (modal de confirmación).

Barra de búsqueda por título.

Paginación en cliente (8 productos por página).

➕ Ruta /nuevo:

Formulario para crear productos con título, precio, descripción, categoría e imagen (URL).

Crea el producto con optimistic UI y redirige al inicio.

✅ Validaciones mínimas:

title requerido.

price > 0.

🔄 Estados de UI:

Loading y manejo de errores.

Rollback en caso de error en edición/eliminación.

🔗 Endpoints usados

GET /products → Obtener lista de productos.

POST /products → Crear producto.

PUT /products/:id → Editar producto.

DELETE /products/:id → Eliminar producto.

ℹ️ Nota: La FakeStore API simula las operaciones de escritura (POST, PUT, DELETE). Los cambios no se persisten en el servidor, pero se mantienen en el estado del frontend gracias al manejo de optimistic UI.

🌐 Deploy en Netlify

El proyecto está desplegado en Netlify y disponible en el siguiente enlace:

👉 Products SPA en Netlify

Configuración utilizada

Build command: npm run build

Publish directory: dist

👨‍💻 Autor

Proyecto desarrollado por Teddy Leonardo Hernández Pérez
📧 teddy.hernandezp02@gmail.com

🌐 GitHub: leoteddgit 