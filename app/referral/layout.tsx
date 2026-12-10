import { Shippori_Mincho } from 'next/font/google';

// Referral Gate のトンマナ A（格式・招待状）: 見出しだけ明朝。本文はこれまでどおりゴシック。
// 変数 --font-mincho は referral.css の h1・h2 で使う。
const mincho = Shippori_Mincho({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-mincho',
});

export default function ReferralLayout({ children }: { children: React.ReactNode }) {
  return <div className={mincho.variable}>{children}</div>;
}
