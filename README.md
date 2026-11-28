# Explora RD — Menú Dinámico con JSON

Aplicación web modular que genera un menú de navegación dinámico a partir de una estructura de datos **JSON**, permitiendo agregar, editar y eliminar opciones (incluyendo submenús, iconos y eventos) en tiempo real sin recargar la página.

## Estructura del Proyecto

```text
menu-dinamico-json/
├── index.html          # Estructura principal de la interfaz
├── css/
│   └── styles.css      # Estilos y diseño responsive (móvil, tableta, escritorio)
├── js/
│   ├── app.js          # Controlador principal y gestión de eventos
│   ├── menuService.js  # Carga de datos desde JSON con respaldo local
│   ├── menuRenderer.js # Renderizado dinámico del DOM (menú y panel admin)
│   └── validators.js   # Sanitización XSS y validación de IDs/enlaces
├── data/
│   └── menu.json       # Estructura de datos inicial del menú
├── docs/
│   └── conceptos.md    # Investigación sobre API, REST, SOAP, JSON, XML y GraphQL
└── README.md           # Documentación del proyecto
```

## Cómo ejecutar localmente

Dado que `index.html` utiliza módulos ES6 (`type="module"`), ábrelo mediante un servidor local (por ejemplo, la extensión **Live Server** en VS Code o `python -m http.server 8000` en la terminal) para que `fetch('./data/menu.json')` cargue el archivo externo sin restricciones CORS del navegador.

