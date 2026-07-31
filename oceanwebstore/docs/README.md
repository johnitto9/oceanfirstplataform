# Delify – Build & Integration Guide

## 1. Contexto general

- **Proyecto:** Sitio de Delify (mayorista autorizado en Bahía Blanca) sobre la base de `nextjs-commerce`.
- **Stack:** Next.js 15 (App Router), React 19, TypeScript, TailwindCSS, Framer Motion, pnpm.
- **Objetivo:** Combinar catálogo animado con un asistente OceanBoy que guía a kioscos/autoservicios, manteniendo tono argentino profesional y reglas estrictas.

## 2. Estructura relevante

```text
nextjs-commerce-main/
├─ app/
│  ├─ api/oceanboy/route.ts          # Proxy OpenRouter
│  ├─ layout.tsx                     # Layout + favicon metadata
│  └─ page.tsx                       # Home + OceanBoyEntry insert
├─ components/
│  ├─ oceanboy-chat.tsx              # UI + glow + quick replies
│  ├─ oceanboy-entry.tsx             # Client wrapper (evita SSR issues)
│  ├─ moving-catalog.tsx, product-card.tsx, counter-stat.tsx, etc.
├─ lib/
│  ├─ oceanboy/system-prompt.ts      # Prompt con datos reales
│  ├─ products.ts                    # Snapshot mayorista usado por el bot
│  └─ cart-context.tsx               # Persistencia localStorage
├─ public/                           # Branding, favicon, assets
├─ .env.example / .env.local         # Variables (ver sección 4)
└─ docs/README.md                    # Este documento
```

## 3. Dependencias clave

- `framer-motion`: animaciones suaves en secciones y burbuja.
- `classnames`, `usehooks-ts`: utilidades para estados UI (si aplica).
- `node-fetch` no requerido: Next fetch nativo.
- CSS se maneja con Tailwind (`globals.css` + clases utilitarias).

## 4. Variables de entorno

Crear `.env.local` (no versionado) copiando desde `.env.example`:

```bash
OPENROUTER_API_KEY=sk-live-xxx   # clave real, nunca subir a git
NEXT_PUBLIC_SITE_URL=https://ocean-golosinas.com.ar
```

- `OPENROUTER_API_KEY`: usada sólo en el server handler (`app/api/oceanboy/route.ts`).
- `NEXT_PUBLIC_SITE_URL`: puede utilizarse para construir URLs absolutas.

> Nota: la `.env.example` mantiene placeholders para facilitar onboarding sin exponer credenciales.

## 5. Datos y prompt

### 5.1 `lib/products.ts`

- Snapshot manual de SKUs destacados (título, precio USD, flag de oferta) usado para respuestas confiables.

### 5.2 `lib/oceanboy/system-prompt.ts`

- Define a OceanBoy como bot oficial, con dirección Brandsen 242, horarios (lun-vie 08-17, sáb 09-12:30).
- Reglas: tono profesional rioplatense (sin “che”), no inventar datos, derivar a WhatsApp `+54 9 11 2233-4455` cuando falte info.
- Lista el catálogo generado desde `products.ts` para evitar drift.

## 6. Backend: `/api/oceanboy`

Ubicación: `app/api/oceanboy/route.ts`

- Método `POST` con payload `{ messages: ChatMessage[] }` (estilo OpenAI Chat).
- Inyecta `system` prompt (ver sección 5) + historial del usuario.
- Llama a OpenRouter (`https://openrouter.ai/api/v1/chat/completions`) con modelo `qwen3-30b-a3b` y headers requeridos (`Authorization: Bearer ...`, `HTTP-Referer`, `X-Title`).
- Manejo de errores: si OpenRouter responde `!ok`, lanza `NextResponse.json({ error }, { status })` para que el frontend muestre un mensaje.
- **Tiempo de respuesta simulado:** el frontend agrega delays humanos, no el backend.

## 7. Frontend & OceanBoy

### 7.1 Contenedor

- `components/oceanboy-entry.tsx` se marca `'use client'` y hace import dinámico de `OceanBoyChat`. Esto evita el error de Next cuando se usaba `ssr:false` en server components.
- `app/page.tsx` coloca `<OceanBoyEntry />` fijo al pie derecho, alineado con el botón de WhatsApp existente.

### 7.2 `OceanBoyChat`

Funciones principales:

1. **Estado del chat** (`messages`, `input`, `isLoading`), quick replies y animación de tipeo con `setTimeout` para simular respuesta humana.
2. **Quick Replies**: cuatro CTA frecuentes (lista de precios, stock bebidas, envíos Bahía Blanca, alta mayorista).
3. **Panel flotante**: bubble toggle + panel conversacional responsivo con `motion.div` para fade/scale.
4. **Validación**: bloquea `send` si input vacío o request en curso.
5. **Errores**: muestra toast textual en el propio panel.

### 7.3 Bubble + Glow

- Robot icon minimalista svg inlined.
- Burbuja: gradiente `from-[#00b4d8] to-[#0077b6]`, sombra `shadow-[0_15px_35px_rgba(0,119,182,0.35)]`.
- Glow:
  - Keyframes definidos en runtime dentro de `useEffect` para evitar conflictos globales.
  - Dos anillos (`4.4rem` y `4.8rem`) centrados con `left/top 50%` y `translate(-50%, -50%)`, escalando suavemente (`scale 1 → 1.25`).
  - Colores `#27c7ff` y `#8afcf3` con opacidades bajas para look “wave/antena”.
  - `Pulse` + `Glow` interiores ajustan brillo sin agrandar el área.
- Posicionamiento:
  - Desktop: `right-[6rem]` (respeta WhatsApp default de Nextjs Commerce).
  - Mobile: `right-[6.3rem]`, `bottom-6` para dejar separación del botón de WhatsApp flotante.

### 7.4 Interacciones

- Hover bubble → `scale-110`.
- Panel usa `motion.div` para opacidad y blur.
- Input + botón `Enviar`: Tailwind minimalista, uppercase, maneta profesional.

## 8. UI General del sitio

- `product-card.tsx`: reorganizado para usar un componente único en home + carruseles, con controles de cantidad responsivos y overlays mobile.
- `moving-catalog.tsx`: cards con links + control de carrito.
- `counter-stat.tsx`: animaciones de números con prefijo/sufijo correcto (ej: “24/7”).
- `cart-context.tsx`: persistencia en `localStorage` para badge + modal, manteniendo paridad con Shopify carrito.
- `app/layout.tsx`: favicon updated con `.ico` optimizado de branding + Apple touch icons.

## 9. Animaciones adicionales

- Secciones home envueltas en `AnimateOnScroll` (basado en Framer Motion) para entradas suaves.
- Contadores y botones usan `motion` para resaltar KPIs.
- MiniHeader sticky aparece al hacer scroll, mostrando CTA rá pida.

## 10. Deploy / builds

1. **Instalación:** `pnpm install` (Node >= 18.18 o 20 LTS).
2. **Desarrollo:** `pnpm dev` (usar `.env.local`).
3. **Build:** `pnpm build && pnpm start`.
4. **Static assets:** Next optimiza en `.next/`; limpiar con `pnpm clean` (si script existe) antes de builds en CI.
5. **Env en producción:** configurar `OPENROUTER_API_KEY` como secret del hosting (Vercel u otro). Nunca exponer en cliente.

## 11. QA & pruebas manuales

- **Chat:** verificar respuestas en Desktop/Mobile, comparando que no use muletillas prohibidas. Testear errores desconectando internet (debe mostrar mensaje).
- **Glow:** revisar Edge/Chrome/Safari para asegurar que los anillos se mantengan centrados.
- **Cart:** agregar/eliminar items desde cards y carrusel; confirmar persistencia tras refresh.
- **SEO assets:** validar favicon en navegadores y Apple touch icon.

## 12. Mantenimiento / extensiones futuras

- Agregar nuevos SKUs: editar `lib/products.ts` (mantener precios formato `USD XX.XX`) y automáticamente aparecerán en el prompt.
- Ajustar tono/respuestas: editar `lib/oceanboy/system-prompt.ts`.
- Cambiar modelo LLM: modificar `model` y headers en `/api/oceanboy/route.ts`.
- Reubicar burbuja en mobile: editar `right-[6.3rem]` en `oceanboy-chat.tsx`.
- Para nuevos quick replies, actualizar el array `quickReplies` y los estilos mantendrán consistencia.

---
Última actualización: 2025-11-27.
