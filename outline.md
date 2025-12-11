# Estructura del Sitio Transcapital Grupo

## Archivos Principales

### index.html
- Página principal con calculadora de préstamos
- Hero con animaciones de partículas
- Sección de servicios destacados
- Testimonios en carrusel
- Información de contacto rápido

### servicios.html
- Página completa de servicios financieros
- Grid de servicios con filtros
- Información detallada de cada servicio
- Formulario de solicitud de préstamo

### historias.html
- Blog de historias de éxito
- Sistema de comentarios
- Filtros por categorías
- Newsletter subscription

### contacto.html
- Formulario de contacto completo
- Información de ubicación y horarios
- Integración con Google Maps
- Múltiples formas de contacto

## Componentes JavaScript

### main.js
- Controlador principal de navegación
- Animaciones de scroll
- Inicialización de librerías
- Manejo de eventos generales

### calculator.js
- Lógica de la calculadora de préstamos
- Gráficos con ECharts.js
- Validación de formularios
- Cálculos financieros

### chatbot.js
- Lógica del asistente virtual Karinita
- Respuestas predefinidas
- Animaciones del chat
- Integración con WhatsApp

### testimonials.js
- Carrusel de testimonios con Splide.js
- Animaciones de transición
- Sistema de calificaciones
- Filtros por tipo de servicio

## Recursos Estáticos

### images/
- hero-bg.jpg (fondo del hero)
- logo.png (logo de Transcapital)
- testimonial-*.jpg (fotos de clientes)
- service-*.jpg (imágenes de servicios)
- karinita-avatar.png (avatar del asistente)
- icons/ (iconos de servicios)

### data/
- testimonials.json (datos de testimonios)
- services.json (información de servicios)
- blog-posts.json (historias para el blog)
- chatbot-responses.json (respuestas de Karinita)

## Estructura de Carpetas

```
/mnt/okcomputer/output/
├── index.html
├── servicios.html
├── historias.html
├── contacto.html
├── main.js
├── calculator.js
├── chatbot.js
├── testimonials.js
├── resources/
│   ├── hero-bg.jpg
│   ├── logo.png
│   ├── karinita-avatar.png
│   ├── testimonial-1.jpg
│   ├── testimonial-2.jpg
│   ├── testimonial-3.jpg
│   ├── service-1.jpg
│   ├── service-2.jpg
│   ├── service-3.jpg
│   └── icons/
│       ├── loan-icon.svg
│       ├── investment-icon.svg
│       └── management-icon.svg
└── data/
    ├── testimonials.json
    ├── services.json
    ├── blog-posts.json
    └── chatbot-responses.json
```

## Dependencias Externas

### CSS
- Tailwind CSS (CDN)
- Google Fonts (Playfair Display, Inter, JetBrains Mono)

### JavaScript Librerías
- Anime.js (CDN)
- ECharts.js (CDN)
- Splide.js (CDN)
- p5.js (CDN)
- Matter.js (CDN)
- PIXI.js (CDN)

### Integraciones
- WhatsApp API
- Facebook embed
- Instagram embed