import { ICONS, Icon } from '@/components/referral/parts';
import './case-cards.css';

// 掲載イメージのカード3枚（紹介パートナーが見る「紹介できる案件」の一覧と同じ形。元は ~/Projects/ReferralPartners/site の cases-board.tsx）。
// 上から: 会社ロゴ・タグ・題名 → こんな会社を紹介 → 紹介料（平均還元額・何に対して何%・毎月か1回か）→ 応募できる人。
// 社名・ロゴを出すのは、了承を得た KUZEN と CloudCut だけ（2026-12-15）。3枚目は架空の会社。紹介料の率と額はすべて見本。
type Card = {
  tone: [string, string];
  cat: { icon: keyof typeof ICONS; name: string };
  brand: { img: string; name: string; w: number; h: number } | { mark: 'c'; name: string };
  tag: string;
  title: string;
  target: string;
  roles: string[];
  avg: string;
  base: string;
  rate: string;
  kind: string;
  once?: boolean;
  who: string;
};

const CARDS: Card[] = [
  {
    tone: ['#3B6E52', '#E8F0E6'],
    cat: { icon: 'tgt', name: '営業・マーケ' },
    brand: { img: '/referral/logos/kuzen.svg', name: 'KUZEN', w: 440, h: 125 },
    tag: 'LINE公式アカウント',
    title: 'LINE公式アカウント運用のご紹介',
    target: '従業員100名以上で、問い合わせ窓口のある会社',
    roles: ['経営者', '窓口の責任者'],
    avg: '月 6万円',
    base: '利用料に対して',
    rate: '20%',
    kind: '毎月・契約中ずっと',
    who: '審査を通った全員',
  },
  {
    tone: ['#9A6B1F', '#F6EEDC'],
    cat: { icon: 'down', name: 'コスト削減' },
    brand: { img: '/referral/logos/cloudcut.png', name: 'CloudCut', w: 640, h: 182 },
    tag: 'クラウド費用の削減',
    title: 'AWS・Google Cloud の利用企業のご紹介',
    target: 'クラウドに月100万円以上払っている会社',
    roles: ['社長', 'CTO'],
    avg: '月 9万円',
    base: '下がった額に対して',
    rate: '20%',
    kind: '毎月・12か月まで',
    who: '審査を通った全員',
  },
  {
    tone: ['#7E5470', '#F2E8EE'],
    cat: { icon: 'users', name: '人事・採用' },
    brand: { mark: 'c', name: 'SampleHire' },
    tag: '採用管理クラウド',
    title: '採用管理クラウドのご紹介',
    target: '採用の担当者が少ない、従業員30名以上の会社',
    roles: ['社長', '人事の責任者'],
    avg: '月 2万円',
    base: '利用料に対して',
    rate: '20%',
    kind: '毎月・12か月まで',
    who: '掲載企業が選んだ方',
  },
];

function Brand({ b }: { b: Card['brand'] }) {
  if ('img' in b) {
    // eslint-disable-next-line @next/next/no-img-element
    return <span className="lg"><img src={b.img} alt={b.name} width={b.w} height={b.h} /></span>;
  }
  return (
    <span className="lg dm">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="9.500" r="3.200" className="w" /><path d="M5.800 18.500a6.500 6.500 0 0 1 12.400 0" className="w" /></svg>
      {b.name}
    </span>
  );
}

export default function CaseCards() {
  return (
    <ul className="rf-cc">
      {CARDS.map((c) => (
        <li key={c.title} style={{ '--c': c.tone[0], '--cs': c.tone[1] } as React.CSSProperties}>
          <div className="hd">
            <Brand b={c.brand} />
            <p className="tags"><span className="cat"><Icon name={c.cat.icon} />{c.cat.name}</span><span>{c.tag}</span></p>
            <h3>{c.title}</h3>
          </div>
          <div className="bub"><small>こんな会社を紹介</small><b>{c.target}</b><p className="roles">{c.roles.map((r) => <span key={r}>{r}</span>)}</p></div>
          <div className="money">
            <p className="av"><small>平均還元額<em>見本</em></small><b>{c.avg}</b></p>
            <p className="pc"><span>{c.base} <b>{c.rate}</b></span><span className={`kd${c.once ? ' once' : ''}`}><Icon name={c.once ? 'chk' : 'repeat'} />{c.kind}</span></p>
          </div>
          <p className="wh"><span><Icon name="doc" />応募できる人</span><b>{c.who}</b></p>
        </li>
      ))}
    </ul>
  );
}
