# maospix-web

Sitio oficial de la familia MAOSPIX (HTML + CSS, sin compilación).
Se publica con GitHub Pages en https://maospix.org (archivo CNAME; DNS en Cloudflare).

- `index.html`: portada (logo, tarjetas de la familia, enlace a servicios y Apoyar).
- `hyprnoct/`, `labwc/`, `kde/`, `niri/`, `cosmic/`, `xfce/`: una página por distro (descarga + SHA-256); en inglés en `en/<distro>/`.
- `servicios/`: servicio técnico (solo en español). El botón de WhatsApp usa `https://wa.me/NÚMERO`.
- `temas/` (en inglés `en/themes/`; `themes/` redirige ahí): galería de temas. Imágenes en `assets/img/temas/`.
- `assets/style.css`: paleta MAOSPIX-ROCK (negro noche, cian neón, magenta y rojo, los colores del logo del león).
- `assets/img/`: capturas en WebP (máx. 1600 px).

Para agregar una versión: copiar la carpeta de una distro (y su par en `en/`),
agregar su tarjeta en `#familia` de las dos portadas y su captura en `assets/img/`.
