import { NextResponse } from 'next/server';
import { join } from 'path';
import { readFileSync } from 'fs';

export async function GET() {
  const filePath = join(process.cwd(), 'public', 'seo', 'og-delify.jpg');
  const file = new Uint8Array(readFileSync(filePath));

  return new NextResponse(file, {
    status: 200,
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
}
