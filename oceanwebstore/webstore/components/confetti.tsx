// Lluvia de confites decorativa para rellenar una sección (absolute inset-0).
// Pensada para ir DETRÁS del contenido (z bajo). Colores que contrastan sobre rosa.
const W = '#ffffff';
const CREAM = '#fdeada';
const YEL = '#f7c948';
const MINT = '#7ad0c0';
const PURP = '#b45ae0';
const LPINK = '#ffd3ea';

// l%, t%, ancho, alto, rotación, color, opacidad. Más densos arriba.
const ITEMS = [
  { l: 6, t: 6, w: 15, h: 5, r: 24, c: W, o: 0.85 },
  { l: 15, t: 10, w: 8, h: 8, r: 0, c: YEL, o: 0.7 },
  { l: 24, t: 5, w: 14, h: 4, r: -32, c: LPINK, o: 0.8 },
  { l: 33, t: 12, w: 13, h: 4, r: 55, c: MINT, o: 0.75 },
  { l: 44, t: 7, w: 6, h: 6, r: 0, c: W, o: 0.8 },
  { l: 55, t: 11, w: 15, h: 5, r: -18, c: CREAM, o: 0.8 },
  { l: 66, t: 6, w: 12, h: 4, r: 40, c: YEL, o: 0.7 },
  { l: 77, t: 12, w: 14, h: 4, r: -50, c: PURP, o: 0.7 },
  { l: 87, t: 7, w: 7, h: 7, r: 0, c: W, o: 0.8 },
  { l: 95, t: 13, w: 13, h: 4, r: 20, c: LPINK, o: 0.8 },
  { l: 9, t: 24, w: 13, h: 4, r: -22, c: MINT, o: 0.7 },
  { l: 21, t: 30, w: 14, h: 5, r: 60, c: W, o: 0.75 },
  { l: 38, t: 26, w: 8, h: 8, r: 0, c: PURP, o: 0.65 },
  { l: 52, t: 32, w: 13, h: 4, r: -40, c: YEL, o: 0.7 },
  { l: 70, t: 27, w: 15, h: 5, r: 28, c: CREAM, o: 0.75 },
  { l: 84, t: 33, w: 12, h: 4, r: -14, c: MINT, o: 0.7 },
  { l: 94, t: 28, w: 6, h: 6, r: 0, c: W, o: 0.75 },
  { l: 5, t: 46, w: 14, h: 4, r: 44, c: LPINK, o: 0.7 },
  { l: 28, t: 52, w: 12, h: 4, r: -30, c: W, o: 0.65 },
  { l: 47, t: 48, w: 7, h: 7, r: 0, c: YEL, o: 0.6 },
  { l: 63, t: 54, w: 14, h: 5, r: 18, c: PURP, o: 0.6 },
  { l: 82, t: 50, w: 13, h: 4, r: -52, c: CREAM, o: 0.65 },
  { l: 13, t: 68, w: 13, h: 4, r: 34, c: MINT, o: 0.6 },
  { l: 41, t: 72, w: 6, h: 6, r: 0, c: W, o: 0.55 },
  { l: 74, t: 70, w: 14, h: 4, r: -24, c: LPINK, o: 0.6 },
  { l: 91, t: 74, w: 11, h: 4, r: 46, c: YEL, o: 0.55 },
  { l: 22, t: 86, w: 12, h: 4, r: -16, c: W, o: 0.5 },
  { l: 58, t: 88, w: 13, h: 4, r: 30, c: CREAM, o: 0.5 },
  { l: 86, t: 90, w: 7, h: 7, r: 0, c: MINT, o: 0.5 }
];

export default function Confetti({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {ITEMS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${s.l}%`,
            top: `${s.t}%`,
            width: `${s.w}px`,
            height: `${s.h}px`,
            backgroundColor: s.c,
            transform: `rotate(${s.r}deg)`,
            opacity: s.o
          }}
        />
      ))}
    </div>
  );
}
