import type { Metadata } from 'next';
import InquiryForm from '@/components/referral/inquiry-form';
import './referral.css';

// 掲載する企業向けの営業ページ（1枚）。新しいドメインを取るまでの仮置きで、取得後はそちらへ転送する。
// サービス名は仮（正式名は未定）。メールのリンクから来た人だけが見る前提なので、検索には出さない（サイトマップにも入れない）。
// 文章は最小限にして、流れ図・ポジショニングマップ・掲載カードの「絵」で伝える。社名・金額はすべて見本。
// 構成と言葉は、配布用の1枚（referral-company-v1.pdf・2026-12-07）にそろえる:
// 見出し → ①紹介の流れと費用がかかる時点 → 特徴4つ → ②ほかの紹介サービスとの違い → 払い方3つ → 掲載の見本 → 起案理由（CloudCut）。
// 呼び名は「紹介パートナー」「毎月の掲載料金」に統一する。
const SERVICE_NAME = '法人サービス向け LTV成果報酬型リファラル営業プラットフォーム';
const TITLE = `サービス掲載のご案内｜${SERVICE_NAME}`;
const DESCRIPTION =
  '経営層とつながりのある紹介パートナーが、貴社の法人向けサービスを紹介します。費用は成約してから。先行募集中にご応募の企業は、毎月の掲載料金が当面無料です。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/referral' },
  robots: { index: false, follow: false },
  openGraph: { type: 'website', url: '/referral', siteName: '株式会社LEI', locale: 'ja_JP', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const ICONS = {
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1',
  mon: 'M3.5 5h17v11h-17zM9 20h6M12 16v4M7 12l3-3 2.5 2 4-4',
  yen: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M8.5 7.5 12 12l3.5-4.5M12 12v5M9 12.500h6M9 15h6',
  chk: 'M5 12.5l4.5 4.5L19 7.5',
  cal: 'M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4',
  user: 'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4 20c1.2-4 4.3-6 8-6s6.8 2 8 6',
  box: 'M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16zM3.5 8 12 12.5 20.5 8M12 12.5v8',
  tgt: 'M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 0 0 0-9M12 11.5v1',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18h2v2M19 18v2',
  pen: 'M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5',
  chat: 'M4 5h16v11H10l-4.5 3.5V16H4z',
  doc: 'M6 3.5h9l3.5 3.5v13.500H6zM9 9h6M9 12.5h6M9 16h4',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17M12 7.5V12l3 2',
  bld: 'M4 20V6l8-3v17M12 9l8 2v9M3 20h18M7.5 9v.01M7.5 12.5v.01M7.5 16v.01M16 13.5v.01M16 16.5v.01',
  users: 'M9 5a3 3 0 1 0 0 6a3 3 0 0 0 0-6M3.5 19c.6-3 2.700-4.600 5.500-4.600s4.900 1.600 5.500 4.600M15.5 5.5a3 3 0 0 1 0 5.500M17.5 14.800c1.700.600 2.700 2 3 4.200',
  eye: 'M2.5 12s3.500-6.500 9.500-6.500 9.500 6.500 9.500 6.500-3.500 6.500-9.500 6.500S2.5 12 2.5 12zM12 9.200a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 0 0 0-5.600',
  list: 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5',
  shield: 'M12 3 5 6v6c0 4.200 2.900 7.400 7 9 4.100-1.600 7-4.800 7-9V6zM9 12l2.200 2.200L15.200 10',
} as const;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

// 12か月ぶんの目盛り（on = 紹介料がかかる月）
function Months({ on, big = false, more = false }: { on: number; big?: boolean; more?: boolean }) {
  return (
    <>
      <div className="rf-tl" aria-hidden="true">
        {Array.from({ length: 12 }, (_, n) => (
          <i key={n} className={n < on ? (big ? 'on big' : 'on') : undefined} />
        ))}
        {more && <em>→</em>}
      </div>
      <div className="rf-tl-x" aria-hidden="true">
        <span>成約</span>
        <span>{more ? '12か月〜' : '12か月'}</span>
      </div>
    </>
  );
}

// 掲載カードの見本3枚（紹介パートナーが見る一覧のイメージ）。実在の会社・条件は載せない。
// 紹介料の型（契約中ずっと／1回だけ／12か月まで）と金額は、下の「紹介料の型」の見本と同じ数字にそろえる。
type Sample = {
  co: string;
  who: string;
  title: string;
  tags: string[];
  target: string;
  roles: string[];
  pts: { icon: keyof typeof ICONS; a: string; b: string }[];
  type: string;
  anon?: boolean; // 社名非公開で載せる見本
  logo?: { mark: 'a' | 'c'; name: string }; // 架空のロゴ（実在の会社ではない）
  once?: boolean;
  base: string;
  rate: string;
  exIf: string;
  exAmt: string;
  lead: string;
};

const SAMPLES: Sample[] = [
  {
    co: 'A社',
    logo: { mark: 'a', name: 'SampleDesk' },
    who: '審査を通った全員',
    title: '問い合わせの一次対応を、AIで自動化する',
    tags: ['問い合わせ対応AI', '通販', 'サービス業'],
    target: '従業員100名以上で、問い合わせ窓口のある会社',
    roles: ['経営者', '窓口の責任者'],
    pts: [
      { icon: 'chat', a: '一次対応を', b: 'AIに任せる' },
      { icon: 'clock', a: '夜間・休日も', b: '止まらない' },
      { icon: 'user', a: '担当者は', b: '難しい件に集中' },
    ],
    type: '契約中ずっと',
    base: '利用料に対して',
    rate: '20%',
    exIf: '月30万円の利用なら',
    exAmt: '毎月 6万円',
    lead: '約1か月',
  },
  {
    co: 'B社',
    anon: true,
    who: '審査を通った全員',
    title: '役員退職金の設計と準備を、専門の担当に任せられる',
    tags: ['役員退職金', 'オーナー企業', '業種を問わず'],
    target: '退任や事業承継を数年内に控える会社',
    roles: ['オーナー経営者'],
    pts: [
      { icon: 'cal', a: '退職金を', b: '計画的に準備' },
      { icon: 'pen', a: '設計から', b: '任せられる' },
      { icon: 'chat', a: '承継の前に', b: '相談できる' },
    ],
    type: '1回だけ',
    once: true,
    base: '契約額に対して',
    rate: '10%',
    exIf: '500万円の契約なら',
    exAmt: '50万円',
    lead: '約1か月',
  },
  {
    co: 'C社',
    logo: { mark: 'c', name: 'SampleHire' },
    who: '掲載企業が選んだ方',
    title: '求人の応募から面接までを、1つの画面で管理する',
    tags: ['採用管理クラウド', '中小企業', '業種を問わず'],
    target: '採用の担当者が少ない、従業員30名以上の会社',
    roles: ['社長', '人事の責任者'],
    pts: [
      { icon: 'doc', a: '応募者を', b: '1か所に集める' },
      { icon: 'cal', a: '面接の日程を', b: '自動で調整' },
      { icon: 'mon', a: '進み具合が', b: 'ひと目で分かる' },
    ],
    type: '12か月まで',
    base: '利用料に対して',
    rate: '20%',
    exIf: '月10万円の利用なら',
    exAmt: '毎月 2万円',
    lead: '約2か月',
  },
];

function SampleCard({ s }: { s: Sample }) {
  return (
    <li className="rf-sc">
      <div className="rf-sc-h">
        {s.anon ? (
          <span className="rf-sc-logo anon"><Icon name="shield" />社名非公開</span>
        ) : (
          s.logo ? (
            <span className={`rf-sc-logo dm ${s.logo.mark}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {s.logo.mark === 'a' ? (
                  <><rect x="2" y="3" width="20" height="15" rx="5" /><path d="M8 18v4l5-4" /><circle cx="8.500" cy="10.500" r="1.400" className="w" /><circle cx="12" cy="10.500" r="1.400" className="w" /><circle cx="15.500" cy="10.500" r="1.400" className="w" /></>
                ) : (
                  <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="9.500" r="3.200" className="w" /><path d="M5.800 18.500a6.500 6.500 0 0 1 12.400 0" className="w" /></>
                )}
              </svg>
              {s.logo.name}
            </span>
          ) : (
            <span className="rf-sc-logo">{s.co}<small>ロゴ</small></span>
          )
        )}
        <span className="rf-sc-who"><small><Icon name="doc" />応募できる人</small>{s.who}</span>
      </div>
      <h3>{s.title}</h3>
      <p className="rf-sc-tags">
        {s.tags.map((t, n) => (
          <span key={t} className={n === 0 ? 'main' : undefined}>{t}</span>
        ))}
      </p>
      <div className="rf-sc-to">
        <span className="av"><Icon name="user" /></span>
        <div>
          <small>紹介相手</small>
          <b>{s.target}</b>
          <p>{s.roles.map((r) => <span key={r}>{r}</span>)}</p>
        </div>
      </div>
      <ul className="rf-sc-pts">
        {s.pts.map((pt) => (
          <li key={pt.a}><span><Icon name={pt.icon} /></span><small>{pt.a}</small><b>{pt.b}</b></li>
        ))}
      </ul>
      <div className="rf-sc-fee">
        <p className="t"><span><Icon name="yen" />紹介料</span><em className={s.once ? 'once' : undefined}>{s.type}</em></p>
        <div className="r">
          <p className="pct"><small>{s.base}</small><b className="num">{s.rate}</b></p>
          <p className="ex"><span><i>例</i>{s.exIf}</span><b className="num">{s.exAmt}</b></p>
        </div>
        <p className="ld"><span><Icon name="cal" />契約成立の目安</span><b>{s.lead}</b></p>
      </div>
    </li>
  );
}

export default function ReferralPage() {
  return (
    <div className="rf">
      <header className="rf-head">
        <div className="in">
          <p className="rf-name">
            <small>掲載企業を先行募集中<i>2027年1Qに正式公開予定</i></small>
            {SERVICE_NAME}
          </p>
          <a className="btn" href="#contact">掲載を相談する</a>
        </div>
      </header>

      <main>
        <div className="rf-hero">
          <div className="in">
            <div>
              <p className="rf-ey">法人向けサービスを提供する会社さまへ</p>
              <h1>
                <span className="pre"><em>法人向けサービス</em>を、<wbr />経営層への紹介で広げる。</span>
                <span className="main"><b>成約してから</b>の費用で。</span>
              </h1>
              <p className="rf-lead">
                経営層とつながりのある紹介パートナーが、貴社の法人向けサービスを紹介します。
              </p>
              <p className="rf-offer">
                <Icon name="chk" />
                <span>先行募集中にご応募の企業は、<b>毎月の掲載料金が当面無料</b></span>
              </p>
              <p className="rf-won"><Icon name="bld" /><span><a href="https://cloudcut.lei-inc.jp/" target="_blank" rel="noopener noreferrer">CloudCut</a> の取引先など、<b>すでに<i className="num">15</i>社以上が掲載決定</b></span></p>
              <p className="rf-cta">
                <a className="btn" href="#contact">掲載を相談する</a>
              </p>
            </div>

            {/* 掲載イメージ（貴社のサービスが、紹介パートナーにこう見える） */}
            <div className="rf-shot" role="img" aria-label="掲載イメージの見本。サービスのカードに、商材、合う相手、紹介料20%、期間、金額の例、紹介リンクを受け取るボタンが並ぶ">
              <p className="rf-tag">掲載イメージ<span>貴社のサービスが、こう載ります</span></p>
              <div className="rf-pc">
                <div className="rf-pc-h">
                  <span className="rf-logo">貴社の<br />ロゴ</span>
                  <span><b>貴社のサービス名</b><small>問い合わせ対応AI（例）</small></span>
                </div>
                <dl className="rf-row"><dt><Icon name="box" />商材</dt><dd>問い合わせの一次対応を、AIで自動化</dd></dl>
                <dl className="rf-row"><dt><Icon name="tgt" />合う相手</dt><dd>従業員100名以上で、問い合わせ窓口のある会社</dd></dl>
                <dl className="rf-row rate">
                  <dt><Icon name="yen" />紹介料</dt>
                  <dd><b className="num">20%</b><span>利用料に対して<br />契約中ずっと</span></dd>
                </dl>
                <dl className="rf-row ex"><dt>たとえば</dt><dd><span>月30万円の利用なら</span><b className="num">毎月 6万円</b></dd></dl>
                <div className="rf-go"><span><Icon name="link" />紹介リンクを受け取る</span></div>
              </div>
              <p className="rf-viz-n">内容・金額は見本です</p>
            </div>
          </div>
        </div>

        {/* ① 紹介の流れと、費用がかかる時点。上の行＝貴社、下の行＝紹介パートナー。成約までは0円 */}
        <section className="tint" id="how">
          <div className="in">
            <div className="rf-sh">
              <h2><i className="rf-no">1</i>紹介の流れと、費用がかかる時点</h2>
            </div>
            <div className="rf-flc">
              <div className="rf-fl">
                <p className="ln l1"><span><Icon name="bld" /></span><b>貴社</b></p>
                <p className="ln l2"><span><Icon name="user" /></span><b>紹介<br />パートナー</b></p>
                <p className="ln l3"><b>費用</b></p>

                <div className="bx co s1"><i>STEP 1</i><em>貴社</em><b>掲載する</b><span>条件は貴社が決定</span></div>
                <span className="el e1" aria-hidden="true" />
                <div className="bx pa s2"><i>STEP 2</i><em>紹介パートナー</em><b>知人に紹介</b><span>経営層の知人へ</span></div>
                <div className="bx pa s3"><i>STEP 3</i><em>紹介パートナー</em><b>商談を設定</b><span>リンクで記録</span></div>
                <span className="el e2" aria-hidden="true" />
                <div className="bx co s4"><i>STEP 4</i><em>貴社</em><b>商談・提案</b><span>見積・交渉も貴社</span></div>
                <p className="fee0"><b className="num">0円</b><span>掲載・紹介・商談・提案まで、費用はかかりません</span></p>
                <div className="bx co s5 goal"><i>STEP 5</i><em>貴社</em><b>成約</b><span>紹介料が発生</span></div>
                <div className="bx pa s6 goal"><em>紹介パートナー</em><b>紹介料</b><span>成約時に受け取る</span></div>
                <p className="fee1"><b>紹介料</b></p>
                <p className="tl t1"><em aria-hidden="true">▶▶▶</em><b>契約が続く間</b></p>
                <p className="tl t2"><em aria-hidden="true">▶▶▶</em><b>紹介料も継続</b></p>
                <p className="fee2"><i>契約が続く間、紹介料は</i><b>設定により継続</b><span><a href="#types">払い方は3つから</a></span></p>
              </div>
            </div>

            <ul className="rf-feat">
              <li><span className="ic"><Icon name="list" /></span><small>毎月の掲載料金</small><b>当面無料</b><p>先行募集中にご応募の企業</p></li>
              <li><span className="ic"><Icon name="users" /></span><small>紹介パートナー</small><b>経営層とつながる層</b><p>登録は審査制。組む相手は選べる</p></li>
              <li><span className="ic"><Icon name="link" /></span><small>紹介リンク</small><b>あとから追える</b><p>誰の紹介で、どこまで進んだか</p></li>
              <li><span className="ic"><Icon name="eye" /></span><small>社名</small><b>公開・非公開を選択</b><p>非公開なら、貴社が承諾した相手にだけ</p></li>
            </ul>
          </div>
        </section>

        {/* ② ほかの紹介サービスとの違い。社名は出さず、型で置く。位置は当社の整理（脚注 ※2） */}
        <section id="map">
          <div className="in">
            <div className="rf-sh">
              <h2><i className="rf-no">2</i>ほかの紹介サービスとの違い</h2>
              <p>ポジショニングマップ（各型の位置は当社の整理です <sup>※2</sup>）</p>
            </div>
            <div className="rf-pmw">
              <div className="rf-pms">
                <div className="rf-pm">
                  <span className="an a1">縦軸：紹介先で会う相手</span>
                  <span className="an a2">横軸：費用が発生する時点</span>
                  <i className="axh" aria-hidden="true" /><i className="axv" aria-hidden="true" />
                  <span className="vy top">経営層</span><span className="vy bot">担当者</span>
                  <span className="hx h1">成約の前から<small>月額・商談ごと</small></span>
                  <span className="hx h2">成約時に1回</span>
                  <span className="hx h3">成約後も継続<small>契約が続く間</small></span>
                  <p className="bb b1"><b>顧問紹介型</b><small>月額・商談ごとの費用</small></p>
                  <p className="bb b2"><b>商談課金型の紹介サービス</b><small>商談1件ごとに費用</small></p>
                  <p className="bb b3"><b>一般的な紹介制度</b><small>成約時に1回の紹介料</small></p>
                  <div className="me">
                    <p className="mh"><u>本サービス</u><b>経営層へ紹介 × 成約後に費用</b></p>
                    <p className="mp">
                      <span><b>1回だけ</b><small>成約時のみ</small></span>
                      <span><b>期間を決めて</b><small>例：12か月まで</small></span>
                      <span className="hot"><b>契約中ずっと</b><small>LTVに応じて少しずつ</small></span>
                    </p>
                    <p className="mn">払い方は、貴社が選べます</p>
                  </div>
                </div>
              </div>
              <p className="rf-pmh" aria-hidden="true">← 図は横に動かせます →</p>
              <ul className="rf-pmp">
                <li><span className="ic"><Icon name="yen" /></span><div><b>商談だけでは0円</b><p>成約してから費用が発生</p></div></li>
                <li><span className="ic"><Icon name="shield" /></span><div><b>すぐ解約されても無駄がない</b><p>払うのは契約が続いた分だけ</p></div></li>
                <li><span className="ic"><Icon name="clock" /></span><div><b>判断が早い</b><p>経営層と直接話せる</p></div></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="tint" id="types">
          <div className="in">
            <div className="rf-sh">
              <h2>紹介料の払い方は、3つから選べます</h2>
            </div>
            <div className="rf-g3">
              <div className="rf-card">
                <h3>1回だけ<small>成約時のみ</small></h3>
                <Months on={1} big />
                <p className="rf-ex num"><span>500万円 × 10%</span><b>50万円を1回</b></p>
              </div>
              <div className="rf-card">
                <h3>期間を決めて<i>例：12か月まで</i><small>毎月の利用料から</small></h3>
                <Months on={12} />
                <p className="rf-ex num"><span>月10万円 × 20%</span><b>毎月2万円</b></p>
              </div>
              <div className="rf-card hot">
                <h3>契約中ずっと<em>LTV成果報酬</em><small>LTVに応じて少しずつ</small></h3>
                <Months on={12} more />
                <p className="rf-ex num"><span>月30万円 × 20%</span><b>毎月6万円</b></p>
              </div>
            </div>
            <p className="rf-smpl">
              <span className="smp">見本</span>金額は見本で、実績ではありません。紹介料の率・期間・成果の条件は、掲載企業ごとに決めます。
            </p>
          </div>
        </section>

        {/* 掲載イメージ（見本3枚）。点線の囲いと札で、実在の会社ではないと分かるようにする */}
        <section id="cases">
          <div className="in">
            <div className="rf-sh">
              <h2>紹介案件の掲載イメージ</h2>
            </div>
            <div className="rf-dummy">
              <p className="rf-dummy-t"><b>見本（ダミー）</b>実在の会社・条件ではありません</p>
              <ul className="rf-scs">
                {SAMPLES.map((s) => <SampleCard key={s.co} s={s} />)}
              </ul>
              <p className="rf-dummy-n">画面は開発中のイメージです。社名・内容・金額はすべて見本で、実績ではありません</p>
            </div>
          </div>
        </section>

        {/* 起案理由。CloudCut について書くのはこの枠だけ（人数・件数・売上は入れない。90%以上は脚注 ※3） */}
        <section className="rf-why" id="proof">
          <div className="in">
            <div className="rf-whyc">
              <div className="wl">
                <small>本サービスの起案理由</small>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/referral/cloudcut-logo-white.png" alt="CloudCut" width={1031} height={337} />
              </div>
              <div className="wr">
                <ul>
                  <li><Icon name="chk" /><span>AWSなどのクラウド費用を削減する <b>CloudCut</b> の、<b>紹介営業のやり方をサービス化</b></span></li>
                  <li><Icon name="chk" /><span>独自に集めた紹介パートナーによる<b>経営者層への商談獲得</b>と<b>高い成約率を実現（90%以上）</b><sup>※3</sup></span></li>
                </ul>
                <p className="wn"><i aria-hidden="true">→</i><span>本サービスは、<b>すでに活動中の紹介パートナー</b>を土台に拡大します</span></p>
              </div>
              <a className="wq" href="https://cloudcut.lei-inc.jp/" target="_blank" rel="noopener noreferrer">CloudCut の<br />サイトを見る<Icon name="link" /></a>
            </div>
          </div>
        </section>

        <section className="tint" id="fit">
          <div className="in">
            <div className="rf-sh">
              <h2>向いている会社</h2>
            </div>
            <ul className="rf-fit">
              <li><span className="ic"><Icon name="cal" /></span><b>継続課金の<br />法人向けサービス</b></li>
              <li><span className="ic"><Icon name="yen" /></span><b>単価が<br />ある程度高い</b></li>
              <li><span className="ic"><Icon name="user" /></span><b>経営者に<br />紹介で売れる</b></li>
            </ul>
            <p className="rf-also">継続課金でなくても、<b>単発で高額な商材</b>（例：役員退職金の設計）は掲載できます。</p>
          </div>
        </section>

        <section id="flow">
          <div className="in">
            <div className="rf-sh">
              <h2>掲載までの流れ</h2>
            </div>
            <ol className="rf-steps">
              <li><span className="ic"><Icon name="chat" /></span><b>相談する</b></li>
              <li><span className="ic"><Icon name="pen" /></span><b>条件を決める</b></li>
              <li><span className="ic"><Icon name="link" /></span><b>掲載・リンク発行</b></li>
              <li className="g"><span className="ic"><Icon name="mon" /></span><b>紹介が始まる</b></li>
            </ol>

            <dl className="rf-faq">
              <div>
                <dt>費用は？</dt>
                <dd><b>掲載・紹介・商談・提案までは0円です。</b>紹介料は、成約してから発生します。先行募集中にご応募の企業は、毎月の掲載料金が当面無料です。</dd>
              </div>
              <div>
                <dt>どんな人が紹介する？</dt>
                <dd>経営層とつながりのある紹介パートナーです。<b>CloudCut ですでに活動中の紹介パートナーを土台に</b>、審査のうえ登録します。組む相手は貴社が選べます。</dd>
              </div>
              <div>
                <dt>成果はどう数える？</dt>
                <dd>紹介リンクから来た相手が、<b>貴社で成約した時点</b>で数えます。商談だけでは、紹介料は発生しません。</dd>
              </div>
              <div>
                <dt>社名を出さずに掲載できる？</dt>
                <dd><b>できます。</b>社名は公開・非公開を選べます。非公開の場合、社名が伝わるのは、貴社が承諾した紹介パートナーだけです。</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="rf-contact" id="contact">
          <div className="in">
            <div>
              <h2>掲載を相談する</h2>
              <p className="lead">合うかどうかの確認だけでも構いません。</p>
              <ul className="rf-ck">
                <li><Icon name="chk" />CloudCut の取引先など、すでに15社以上が掲載決定</li>
                <li><Icon name="chk" />先行募集中のご応募は、毎月の掲載料金が当面無料</li>
                <li><Icon name="chk" />相談しても、掲載の義務はありません</li>
              </ul>
              <p className="rf-print-only">
                <b>ご相談は、メールへのご返信で</b>
                または info@lei-inc.jp ／ 03-5843-6961（株式会社LEI）まで
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>

        <div className="rf-notes">
          <div className="in">
            <p>※ 紹介料の率・期間・成果の条件は、掲載企業ごとに決めます。「LTV成果報酬」＝契約が続く間、利用料の一定割合を紹介料として払う型です。毎月の掲載料金が当面無料になるのは、先行募集中にご応募いただいた企業です。掲載の可否は当社で判断します。正式公開は2027年1Qの予定です。</p>
            <p>※2 各型の位置は、公開情報をもとにした当社の整理（2026年11月時点）で、サービスにより異なります。本サービスの位置は、設計上の狙いです。</p>
            <p>※3 CloudCut の商談・成約のうち、紹介パートナーによる商談がきっかけだったものの割合（当社調べ）。</p>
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
