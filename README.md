# LuxTime — experiencia web conceptual

Proyecto académico individual de una marca conceptual de relojería. El sitio presenta una identidad visual editorial y una colección ficticia para practicar HTML, CSS y JavaScript.

> **Aviso:** LuxTime no es una tienda real. Los nombres de modelos, referencias a marcas, precios, disponibilidad y relato de marca son ilustrativos. No se venden productos ni se reciben pagos.

## Sitio de demostración

https://luxtime-0.netlify.app/

## Páginas

- **Inicio:** presentación de la identidad visual y selección editorial.
- **Colección:** catálogo interactivo con búsqueda, filtros por estilo y precio, ordenamiento y vista de lista/cuadrícula.
- **Bolsa:** permite agregar y quitar artículos, modificar cantidades, calcular el total estimado y copiar un resumen. Los datos se guardan en el almacenamiento local del navegador.
- **La marca:** relato conceptual y propósito del ejercicio.
- **Contacto:** validación del formulario en el navegador. No transmite información a un servidor.

## Tecnologías

- HTML5 semántico.
- CSS3, Grid, Flexbox y media queries.
- JavaScript sin dependencias externas.
- `localStorage` para persistir la bolsa de demostración en el mismo navegador.

## Estructura principal

```
luxtime-web/
├── assets/
│   └── images/
├── css/
│   └── site.css
├── html/
│   ├── catalogo.html
│   ├── contacto.html
│   └── historia.html
├── js/
│   └── catalogo.js
├── index.html
└── README.md
```

## Alcance y limitaciones

La experiencia interactiva funciona en el navegador, pero no equivale a un comercio electrónico real:

- No hay backend, base de datos ni inventario sincronizado.
- La bolsa se almacena únicamente en el navegador del visitante.
- Copiar el resumen no crea una orden ni reserva productos.
- No hay pasarela de pagos, autenticación ni gestión de clientes.
- El formulario de contacto valida los campos, pero no envía mensajes.
- Para habilitar pedidos y mensajes reales se debe configurar un backend o un servicio externo y proporcionar canales de contacto legítimos.
- Las fotografías disponibles son recursos del proyecto y pueden no corresponder exactamente a cada referencia conceptual.

## Autoría

Proyecto académico desarrollado individualmente por **Agatonn10**.

GitHub: https://github.com/agatonn10
