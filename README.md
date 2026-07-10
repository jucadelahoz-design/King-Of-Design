# King of Design — Sitio Web

Sitio web estático (HTML + CSS + JS puro, sin build step) para **King of Design**,
empresa de diseño interior, domótica, iluminación y automatización residencial.

Construido a partir del brief del cliente y del diseño UI de referencia. Paleta
dorado/negro/crema, tipografías Cormorant Garamond + Poppins + Open Sans,
totalmente responsive (mobile/tablet/desktop), con parallax en el header/hero,
animaciones de scroll, hover effects y micro-interacciones.

## Estructura

```
kod/
├── index.html              → toda la página (una sola vista, secciones ancla)
├── assets/
│   ├── css/style.css        → estilos, paleta, animaciones, responsive
│   ├── js/main.js           → parallax, scroll-reveal, filtros, lightbox, menú móvil
│   └── img/*.svg            → ilustraciones de marca originales (línea dorada)
└── README.md
```

## Cómo verlo localmente

No requiere instalación. Abre `index.html` directamente en el navegador, o sirve
la carpeta con cualquier servidor estático:

```bash
cd kod
python3 -m http.server 8080
# abre http://localhost:8080
```

## Publicar en GitHub

1. Crea el repositorio en GitHub (puede estar vacío).
2. Desde esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Sitio King of Design v1"
   git branch -M main
   git remote add origin <URL_DE_TU_REPO>
   git push -u origin main
   ```
3. Para publicarlo gratis con **GitHub Pages**: Settings → Pages → Branch `main` /
   root → Save. El sitio queda disponible en `https://<usuario>.github.io/<repo>/`.

## Secciones incluidas (según brief)

- Header con logo, navegación, CTA WhatsApp y menú móvil.
- Hero con parallax, headline, subheadline y doble CTA.
- Acerca de: historia, estadísticas animadas, imagen.
- Servicios: 5 disciplinas + tarjeta CTA "proyecto llave en mano".
- Portafolio: 12 proyectos con filtros por categoría y lightbox.
- Testimonios de clientes.
- Feed de Instagram (grid, ver nota de integración abajo).
- Contacto: WhatsApp, email, formulario.
- Footer con enlaces y redes sociales.
- Botón flotante de WhatsApp en todas las vistas.

## Integraciones pendientes de credenciales reales

El sitio está **listo para conectar**, pero estas integraciones requieren llaves
del cliente que no existían al momento de construir el sitio:

- **WhatsApp**: reemplaza el número `5215500000000` en `index.html` (aparece en
  el header, hero flotante y sección de contacto) por el número real del negocio,
  formato internacional sin signos `+` ni espacios.
- **Instagram**: `assets/js/main.js` (sección `igGrid`) actualmente reutiliza las
  imágenes del portafolio como grid de demostración. Para el feed real, integrar
  Instagram Basic Display API o Graph API y reemplazar el bloque marcado con
  `NOTA PARA DESARROLLO`.
- **Formulario de contacto**: actualmente simula el envío en el navegador. Para
  que llegue por email real, conectar a un servicio como Formspree, EmailJS, o
  un endpoint propio (Netlify Forms si se aloja ahí).
- **Google Analytics**: agregar el snippet de gtag.js antes de `</head>` en
  `index.html` con el ID de medición del cliente.
- **Google Maps**: si se requiere mostrar ubicación, se puede insertar un iframe
  de Google Maps en la sección de contacto.

## Notas de diseño

- Las imágenes son ilustraciones vectoriales originales (línea dorada sobre
  fondo oscuro) creadas para este proyecto — no son fotografías de stock.
  Cuando el cliente entregue fotografía real de sus proyectos, sustituir los
  archivos en `assets/img/` manteniendo los mismos nombres de archivo para que
  el resto del sitio no requiera cambios.
- Animaciones respetan `prefers-reduced-motion` para accesibilidad.
- Contraste y tamaños de fuente pensados para legibilidad AA.
