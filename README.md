# Paradise Nursery 🌿

Aplicación web sencilla desarrollada en **React** y **JavaScript** para la empresa
**Paradise Nursery**, una tienda de plantas de interior. Permite a los usuarios explorar
un catálogo de plantas organizado por categorías, agregarlas a un carrito de compras y
gestionar dicho carrito (aumentar/disminuir cantidades, eliminar artículos y ver el total).

## Características

- Página de inicio con el nombre de la empresa, una breve introducción y un botón para
  comenzar a comprar.
- Sección "Acerca de" con los detalles de la empresa.
- Listado de plantas agrupado en varias categorías, cada planta con miniatura, nombre y
  precio.
- Botón "Agregar al carrito" que se deshabilita una vez el producto fue añadido.
- Icono de carrito en la barra de navegación que muestra dinámicamente el número total
  de artículos.
- Barra de navegación presente tanto en el listado de plantas como en la página del
  carrito, con enlaces a Inicio, Plantas y Carrito.
- Página de carrito de compras con:
  - Total general del carrito.
  - Costo total por cada planta.
  - Miniatura, nombre y precio unitario de cada artículo.
  - Botones para aumentar/disminuir la cantidad.
  - Botón para eliminar un artículo del carrito.
  - Botón de pago (muestra el mensaje "Próximamente").
  - Botón "Continuar comprando" que regresa al listado de plantas.
- Manejo del estado del carrito de compras mediante **Redux Toolkit**.

## Tecnologías utilizadas

- React
- JavaScript (ES6+)
- Redux Toolkit / React-Redux
- CSS3

## Estructura del proyecto

```
paradise-nursery/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AboutUs/
│   │   │   ├── AboutUs.jsx
│   │   │   └── AboutUs.css
│   │   ├── ProductList/
│   │   │   ├── ProductList.jsx
│   │   │   └── ProductList.css
│   │   └── CartItem/
│   │       ├── CartItem.jsx
│   │       └── CartItem.css
│   ├── redux/
│   │   ├── store.js
│   │   └── CartSlice.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Instalación y ejecución local

1. Clona el repositorio:
   ```bash
   git clone <URL-del-repositorio>
   cd paradise-nursery
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta la aplicación en modo desarrollo:
   ```bash
   npm start
   ```
4. Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Despliegue en GitHub

Este proyecto está pensado para ser subido a un repositorio de GitHub, incluyendo la
siguiente evidencia solicitada en la tarea:

1. URL del archivo `README.md`.
2. URL del archivo `AboutUs.jsx`.
3. URL del archivo `App.css`.
4. URL del archivo `App.jsx`.
5. URL del archivo `CartSlice.jsx`.
6. URL del archivo `ProductList.jsx`.
7. URL del archivo `CartItem.jsx`.

## Autor

Proyecto desarrollado como parte de una tarea académica sobre React y JavaScript.
