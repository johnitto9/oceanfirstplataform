# Ocean · Landing

Landing de **Ocean (Distribuidora de Golosinas Ocean)**, Bahía Blanca, desde 1966.
Estética de ecommerce mayorista, sin checkout: el cliente arma el pedido y lo envía por WhatsApp.

```bash
pnpm install
pnpm dev     # http://localhost:3100
pnpm build && pnpm start
```

Stack: Next.js 16 · React 19 · Tailwind v4 · framer-motion (mismo stack que `oceanwebstore/webstore`).

## Qué editar

Todo el contenido vive en `lib/data.ts`:

- `OCEAN.whatsapp`: **completar** con el número real (ej. `5492914000000`). Si está vacío, WhatsApp abre el selector de contacto.
- `OCEAN.hours`: horarios (hoy son placeholder).
- `PRODUCTS` / `FELFORT`: productos y presentaciones. Las presentaciones son de ejemplo, hay que validarlas con la lista real.
- `BRANDS`: marquesina de marcas (candidatas, a confirmar).

Imágenes:
- `public/products/<id>.webp`: fotos de producto. Las de Felfort salen del catálogo oficial (felfort.com.ar); el resto son fotos
  de fabricante publicadas en Carrefour/Día/Jumbo (recortadas para quitar los banners del súper). Para sumar un producto: agregá la
  foto con el mismo `id` que en `lib/data.ts`.
- `public/brands/*.webp`: logos de marcas (Wikimedia Commons).
- Paleta: la original de Ocean (azul `#0071ce`, cyan `#00aee6`, amarillo `#f5b700`, navy `#04264b`), definida en `app/globals.css`.

## Secciones

Hero con buscador → marquesina de marcas → categorías (bento) → spotlight Felfort → catálogo filtrable con "Agregar al pedido"
→ banner de temporada (fiestas) → cómo pedir → datos → visitanos (mapa) → footer. El pedido queda en `localStorage` (`ocean-pedido`).
