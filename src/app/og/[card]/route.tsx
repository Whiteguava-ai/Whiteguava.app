import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SHARE_CARDS } from '@/lib/share-cards';

const asset = (name: string) => readFile(join(process.cwd(), 'src/assets/og', name));

export function generateStaticParams() {
  return [...SHARE_CARDS.keys()].map((card) => ({ card }));
}

export async function GET(_: Request, { params }: RouteContext<'/og/[card]'>) {
  const card = SHARE_CARDS.get((await params).card);
  if (!card) return new Response('Not found', { status: 404 });
  const [medium, bold, art, logo] = await Promise.all([asset('figtree-500.ttf'), asset('figtree-700.ttf'), asset(`${card.shape}.jpg`), readFile(join(process.cwd(), 'public/brand/whiteguava-logo.png'))]);
  const size = card.title.length > 52 ? 58 : card.title.length > 36 ? 66 : 80;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#fff', fontFamily: 'Figtree', color: '#17191d' }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${art.toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 672, height: '100%', padding: '60px 0 60px 64px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={`data:image/png;base64,${logo.toString('base64')}`} height={58} style={{ objectFit: 'contain', objectPosition: 'left' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: '#c8102e' }}>{card.kicker}</div>
            <div style={{ display: 'flex', marginTop: 18, fontSize: size, fontWeight: 700, lineHeight: 1.03, letterSpacing: -0.045 * size }}>{card.title}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 500, color: '#50555e' }}>thewhiteguava.in</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000' }, fonts: [{ name: 'Figtree', data: medium, weight: 500 }, { name: 'Figtree', data: bold, weight: 700 }] },
  );
}
