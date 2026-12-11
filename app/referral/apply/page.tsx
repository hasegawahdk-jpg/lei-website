import type { Metadata } from 'next';
import ReferralForm from '@/components/referral/inquiry-form';
import { Icon } from '@/components/referral/parts';
import { Motion } from '@/components/referral/motion';
import '../referral.css';

// 掲載企業の問い合わせフォームだけの短いページ。配布用の1枚（掲載企業向け）の QR の行き先。
// くわしい案内は /referral。検索には出さない。
const SERVICE_NAME = 'Referral Gate';
const TITLE = `掲載のお問い合わせ｜${SERVICE_NAME}`;
const DESCRIPTION = '法人向けサービスの掲載のお問い合わせフォームです。先行募集中にご応募の企業は、毎月の掲載料金が当面無料です。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/referral/apply' },
  robots: { index: false, follow: false },
  openGraph: { type: 'website', url: '/referral/apply', siteName: '株式会社LEI', locale: 'ja_JP', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function ReferralApplyPage() {
  return (
    <div className="rf">
      <Motion />
      <header className="rf-head">
        <div className="in">
          <p className="rf-name">
            <img className="rf-brand" src="/referral/referral-gate-header-white.svg" alt={SERVICE_NAME} width={396} height={73} />
            <span className="rf-for">掲載企業向け</span>
          </p>
          <nav className="rf-nav" aria-label="案内">
            <a href="/referral#how">しくみ</a>
            <a href="/referral#types">紹介料の型</a>
            <a className="x" href="/referral/partner">紹介パートナーの方へ</a>
          </nav>
          <a className="btn ghost" href="/referral">サービスの案内を見る</a>
        </div>
      </header>

      <main>
        <section className="rf-contact rf-solo" id="contact">
          <div className="in">
            <div>
              <p className="rf-ey">法人向けサービスを提供する会社さまへ</p>
              <h1>掲載を相談する</h1>
              <p className="lead">経営層とつながりのある紹介パートナーが、貴社の法人向けサービスを紹介します。費用は、成約してから。</p>
              <ul className="rf-ck">
                <li><Icon name="chk" />CloudCut の取引先など、すでに15社以上が掲載決定</li>
                <li><Icon name="chk" />先行募集中のご応募は、毎月の掲載料金が当面無料</li>
                <li><Icon name="chk" />掲載・紹介・商談・提案まで、費用はかかりません</li>
              </ul>
              <p className="rf-back"><a href="/referral">紹介の流れ・払い方・掲載イメージを見る →</a></p>
            </div>
            <ReferralForm kind="company" />
          </div>
        </section>

        <div className="rf-x">
          <div className="in">
            <span>経営層とつながりのある方へ</span>
            <a href="/referral/partner">紹介パートナーとして登録したい方は、こちら →</a>
          </div>
        </div>

        <div className="rf-notes">
          <div className="in">
            <p>※ 紹介料の率・期間・成果の条件は、掲載企業ごとに決めます。毎月の掲載料金が当面無料になるのは、先行募集中にご応募いただいた企業です。掲載の可否は当社で判断します。正式公開は2027年1Qの予定です。</p>
          </div>
        </div>
      </main>

      <footer className="rf-foot">
        <div className="in">
          <span>運営会社</span>
          <b>株式会社LEI</b>
          <span>東京都渋谷区神宮前六丁目23番4号</span>
          <span>TEL 03-5843-6961</span>
          <a href="https://lei-inc.jp/#service">運営会社の他のサービスを見る →</a>
        </div>
      </footer>
    </div>
  );
}
