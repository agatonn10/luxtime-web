# LuxTime — Prototipo web académico

LuxTime es un proyecto académico individual que desarrollé para practicar la construcción de un sitio web de presentación y catálogo para una marca conceptual de relojería.

> **Importante:** LuxTime no representa una empresa real. Los productos, precios, existencias, historia corporativa, premios, testimonios y datos de contacto son contenido de demostración. El sitio no procesa compras ni envía formularios.

## Sitio publicado

[Ver prototipo en Netlify](https://luxtime-0.netlify.app/)

## Objetivo

Explorar la estructura de un sitio multipágina, la presentación visual de productos y la organización de contenido para una marca conceptual.

## Secciones

- **Inicio:** presentación de la marca y selección de relojes destacados.
- **Catálogo:** cuadrícula de productos de ejemplo.
- **Historia:** narrativa conceptual, valores y contenido visual de demostración.
- **Contacto:** formulario visual sin conexión a un servicio de envío.

## Tecnologías

- HTML5
- CSS3
- Flexbox y CSS Grid
- Media queries y animaciones CSS
- JavaScript básico para mostrar el estado demostrativo del formulario

## Estructura

```
luxtime-web/
├── assets/
│   └── images/
├── css/
│   ├── catalogo.css
│   ├── contacto.css
│   └── historia.css
├── html/
│   ├── catalogo.html
│   ├── contacto.html
│   └── historia.html
├── index.html
├── styles.css
└── README.md
```

## Estado y limitaciones conocidas

Este repositorio contiene un prototipo frontend, no una tienda electrónica terminada.

- No hay backend, base de datos, carrito, pagos ni gestión real de inventario.
- El formulario de contacto no transmite información.
- Los filtros y el selector de vista del catálogo son controles visuales y permanecen deshabilitados.
- Las fotografías definitivas de los 20 modelos del catálogo están pendientes; se utiliza una imagen neutral de reemplazo.
- La información de la marca es ficticia y debe mantenerse identificada como contenido conceptual.

## Autoría

Proyecto académico desarrollado individualmente por **Agatonn10**.

- GitHub: https://github.com/agatonn10

## Próximas mejoras

1. Incorporar fotografías propias o recursos con licencia adecuada para cada producto.
2. Implementar filtros reales en el catálogo.
3. Conectar el formulario a un servicio seguro de recepción de mensajes, si el proyecto lo requiere.
4. Revisar accesibilidad, rendimiento y comportamiento en distintos tamaños de pantalla.
5. Unificar el sistema visual de las cuatro páginas.
