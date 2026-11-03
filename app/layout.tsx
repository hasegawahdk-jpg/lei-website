import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '株式会社LEI | AIファーストの事業で、ビジネスを最適化する。',
  description: '最先端のAI活用により、ビジネスの最適化を。CloudCut（クラウド・AIコスト最適化） / Jirei-Press（導入事例制作） / AI実装支援 / 介護DX支援。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
