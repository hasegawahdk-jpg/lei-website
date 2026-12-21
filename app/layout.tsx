import type { Metadata } from 'next';
import './globals.css';

const TITLE = '株式会社LEI | AIファーストの事業で、ビジネスを最適化する。';
const DESCRIPTION = '最先端のAI活用により、ビジネスの最適化を。CloudCut（クラウド・AIコスト最適化） / Referral Gate（法人向けサービスの紹介営業） / Jirei-Press（導入事例制作） / AI実装支援 / 介護DX支援。';

// OGP 画像・アイコンは app/opengraph-image.png・icon.png・apple-icon.png を Next.js が自動で読み込む
export const metadata: Metadata = {
  metadataBase: new URL('https://lei-inc.jp'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: '株式会社LEI',
    locale: 'ja_JP',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

// スマホ幅なら、描画前に html に data-sp を付ける（PC 用レイアウトが一瞬見えるのを防ぐ。globals.css 参照）
const DEVICE_SCRIPT = `try{if(matchMedia('(max-width: 767px)').matches)document.documentElement.setAttribute('data-sp','')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: DEVICE_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
