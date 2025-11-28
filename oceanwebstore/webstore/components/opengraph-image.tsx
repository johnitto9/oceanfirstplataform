import { ImageResponse } from 'next/og';
import { join } from 'path';
import { readFile } from 'fs/promises';

export type Props = {
  title?: string;
};

export default async function OpengraphImage(
  props?: Props
): Promise<ImageResponse> {
  const { title } = {
    ...{
      title: process.env.SITE_NAME || 'Ocean Golosinas'
    },
    ...props
  };

  const file = await readFile(join(process.cwd(), './fonts/Inter-Bold.ttf'));
  const font = Uint8Array.from(file).buffer;

  return new ImageResponse(
    (
      <div tw="flex h-full w-full flex-col items-center justify-center" 
           style={{
             background: 'linear-gradient(135deg, #0099d8 0%, #00b0e6 50%, #00c8ff 100%)'
           }}>
        <div tw="flex flex-col items-center">
          {/* Ocean Golosinas branding */}
          <div tw="flex items-center mb-8">
            <div tw="text-white text-8xl font-black tracking-tight">
              OCEAN
            </div>
          </div>
          <div tw="text-white text-5xl font-bold mb-6">
            {title}
          </div>
          <div tw="text-white/90 text-3xl font-medium text-center max-w-3xl">
            Mayorista de golosinas, snacks y bebidas importadas
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Inter',
          data: font,
          style: 'normal',
          weight: 700
        }
      ]
    }
  );
}
