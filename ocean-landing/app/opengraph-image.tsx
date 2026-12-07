import { ImageResponse } from 'next/og';

export const alt = 'Ocean · Distribuidora de golosinas en Bahía Blanca desde 1966';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', backgroundColor: '#04264b', color: '#fff', padding: '78px 88px', position: 'relative' }}>
      <div style={{ display: 'flex', width: 170, height: 12, backgroundColor: '#f5b700', borderRadius: 8 }} />
      <div style={{ display: 'flex', fontSize: 132, fontWeight: 900, letterSpacing: -8, marginTop: 58, lineHeight: 1 }}>OCEAN</div>
      <div style={{ display: 'flex', fontSize: 48, fontWeight: 700, color: '#00aee6', marginTop: 26 }}>Golosinas para todos</div>
      <div style={{ display: 'flex', fontSize: 28, marginTop: 22 }}>Mayorista y minorista · Bahía Blanca · Desde 1966</div>
      <div style={{ display: 'flex', position: 'absolute', bottom: 0, left: 0, width: '100%', height: 18, backgroundColor: '#0071ce' }} />
    </div>,
    size
  );
}
