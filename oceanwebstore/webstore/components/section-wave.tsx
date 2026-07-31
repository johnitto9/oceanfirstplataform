// Divisor de secciones con diseño en capas:
//  - default: ondas tonales superpuestas (inversas) del color de arriba al de abajo.
//  - sandwich: capas ice cream sandwich minimalistas (crema / crema-rosa / chocolate / galleta).
// En ambos, una lluvia sutil de confites. Proporciones verificadas rasterizando.
type SectionWaveProps = {
  from: string;
  to: string;
  sandwich?: boolean;
  className?: string;
};

const PINK = '#ec0a8e';
const PURPLE = '#7a20c0';
const YELLOW = '#f7c948';
const MINT = '#7ad0c0';
const WHITE = '#ffffff';
const CREAM = '#fdeada';
const CREAM_PINK = '#ffd3ea';
const BROWN = '#5f3a24';

function mix(a: string, b: string, t: string | number) {
  const f = typeof t === 'number' ? t : parseFloat(t);
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * f).toString(16).padStart(2, '0')).join('');
}

// Onda suave; `phase` invierte la dirección para superponer capas orgánicamente.
function wave(y: number, H: number, amp: number, crests: number, phase: number) {
  const seg = 1440 / crests;
  let d = `M0,${y}`;
  for (let i = 0; i < crests; i++) {
    const dir = (i + phase) % 2 === 0 ? amp : -amp;
    const cx = (seg * i + seg / 2).toFixed(1);
    const cy = (y + dir).toFixed(1);
    const ex = (seg * (i + 1)).toFixed(1);
    d += ` Q${cx},${cy} ${ex},${y}`;
  }
  return `${d} L1440,${H} L0,${H} Z`;
}

const CONFETTI = [
  { l: 5, t: 30, r: 20, c: WHITE },
  { l: 11, t: 62, r: -30, c: PINK },
  { l: 18, t: 26, r: 55, c: YELLOW },
  { l: 25, t: 64, r: -12, c: PURPLE },
  { l: 32, t: 34, r: 78, c: MINT },
  { l: 39, t: 66, r: 18, c: PINK },
  { l: 46, t: 28, r: -48, c: WHITE },
  { l: 53, t: 60, r: 42, c: PURPLE },
  { l: 60, t: 32, r: -22, c: CREAM },
  { l: 67, t: 64, r: 68, c: PINK },
  { l: 74, t: 30, r: 12, c: YELLOW },
  { l: 81, t: 58, r: -38, c: PURPLE },
  { l: 88, t: 36, r: 28, c: MINT },
  { l: 94, t: 62, r: -14, c: PINK }
];

export default function SectionWave({ from, to, sandwich = false, className = '' }: SectionWaveProps) {
  const H = sandwich ? 68 : 64;
  const layers = sandwich
    ? [
        { c: CREAM, y: 16, amp: 7, ph: 0 },
        { c: CREAM_PINK, y: 28, amp: 6, ph: 1 },
        { c: BROWN, y: 42, amp: 7, ph: 0 },
        { c: to, y: 56, amp: 6, ph: 1 }
      ]
    : [
        { c: mix(from, to, 0.42), y: 18, amp: 7, ph: 0 },
        { c: mix(from, to, 0.72), y: 32, amp: 7, ph: 1 },
        { c: to, y: 48, amp: 7, ph: 0 }
      ];

  return (
    <div
      aria-hidden
      className={`pointer-events-none relative -mt-px w-full overflow-hidden ${
        sandwich ? 'h-12 sm:h-16' : 'h-11 sm:h-14'
      } ${className}`}
    >
      <svg viewBox={`0 0 1440 ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <rect width={1440} height={H} fill={from} />
        {layers.map((l, i) => (
          <path key={i} fill={l.c} d={wave(l.y, H, l.amp, 3, l.ph)} />
        ))}
      </svg>

      {CONFETTI.map((s, i) => (
        <span
          key={`s${i}`}
          className="absolute rounded-full"
          style={{
            left: `${s.l}%`,
            top: `${s.t}%`,
            width: '13px',
            height: '4px',
            backgroundColor: s.c,
            transform: `rotate(${s.r}deg)`,
            opacity: 0.9
          }}
        />
      ))}
    </div>
  );
}
