# 🎨 Branding Delify

Rebranding de "Ocean Golosinas" → **Delify**. Delify juega con el **rosa chillón** (primario)
y el **morado** del logo (secundario).

## Paleta

Jerarquía: **rosa chillón manda**, rosa suave para contraste/degradés, **púrpura solo como acento/detalle** (y el logo).

| Rol | Hex | Uso |
|---|---|---|
| Rosa chillón (PRIMARIO, dominante) | `#ec0a8e` | Hero, CTAs, botones, badges, links — el color que manda |
| Rosa suave (contraste) | `#f73aa8` · `#ff5cb8` · `#ff7ec8` · `#ffe1f2` | Degradés (chillón→suave), superficies secundarias |
| Rosa oscuro (hover) | `#c00a76` | Estados hover de botones rosa |
| Púrpura (ACENTO/detalle únicamente) | `#7a20c0` | Eyebrow labels (`ecosistema delify`, `flujo mayorista`), iconos de servicio, pago alternativo, el logo. NO en fills grandes |
| Púrpura oscuro | `#5b1690` | Hover del acento púrpura |
| Texto profundo | `#2a0a3f` / `#3a0a4f` | Títulos y texto sobre fondo claro |
| Fondo crema rosado | `#fff5fb` | Fondo de página |

Definidos como CSS vars en `app/globals.css` (`--delify-pink`, `--delify-purple`, etc.)
y aplicados como hex en los componentes.

## Assets (en `public/`)

| Archivo | Qué es |
|---|---|
| `public/ocean/wordmark.png` | Wordmark "Delify" (navbar) |
| `public/ocean/logo-full.png` | Logo grande |
| `public/ocean/logo-icon.png` | Ícono circular rosa con "D" blanca (estilo avatar de IG) |
| `public/favicon.png` · `public/favicon.ico` | Favicons |
| `public/seo/og-delify.jpg` | Imagen Open Graph 1200×630 (degradé rosa→morado) |

> El path `public/ocean/` se mantuvo a propósito (identificador interno). Solo se
> reemplazaron los **píxeles** por assets Delify; las rutas de código no cambiaron.
> El logo fuente está en la raíz del repo: `logo-delify.png`.

## Regenerar assets
Los assets derivados se generan desde `logo-delify.png` (wordmark) + dibujo del ícono.
Si cambia el logo, reemplazá `logo-delify.png` y regenerá `wordmark`, `logo-icon`, `favicon` y `og-delify`.
