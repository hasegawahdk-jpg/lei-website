import type { Metadata } from 'next';
import ReferralForm from '@/components/referral/inquiry-form';
import { ICONS, Icon } from '@/components/referral/parts';
import { Motion } from '@/components/referral/motion';
import './referral.css';

// 掲載する企業向けの営業ページ（1枚）。新しいドメインを取るまでの仮置きで、取得後はそちらへ転送する。
// サービス名は Referral Gate（2026-12-10 決定）。ロゴは ~/Projects/ReferralPartners/brand/ が元。メールのリンクから来た人だけが見る前提なので、検索には出さない（サイトマップにも入れない）。
// 文章は最小限にして、流れ図・ポジショニングマップ・掲載カードの「絵」で伝える。社名・金額はすべて見本。
// 構成と言葉は、配布用の1枚（referral-company-v1.pdf・2026-12-07）にそろえる:
// 見出し → ①紹介の流れと費用がかかる時点 → 特徴4つ → ②ほかの紹介サービスとの違い → 払い方3つ → 掲載の見本 → 起案理由（CloudCut）。
// 呼び名は「紹介パートナー」「毎月の掲載料金」に統一する。
const SERVICE_NAME = 'Referral Gate';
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
      <Motion />
      <header className="rf-head">
        <div className="in">
          <p className="rf-name">
            <img className="rf-brand" src="/referral/referral-gate-header-white.svg" alt={SERVICE_NAME} width={396} height={73} />
            <span className="rf-for">掲載企業向け</span>
          </p>
          <nav className="rf-nav" aria-label="ページ内の案内">
            <a href="#how">しくみ</a>
            <a href="#types">紹介料の型</a>
            <a href="#cases">掲載イメージ</a>
            <a className="x" href="/referral/partner">紹介パートナーの方へ</a>
          </nav>
          <a className="btn" href="#contact">掲載を相談する</a>
        </div>
      </header>

      <main>
        <div className="rf-hero">
          <div className="in">
            <div>
              <p className="rf-ey"><span className="rf-launch">2027年1月 公開予定</span>法人向けサービスを提供する会社さまへ</p>
              <h1>
                <span className="pre">紹介パートナーが<em>経営層</em>へとつなぎ<br />
                  <em>成約・LTVベース</em>で費用が発生する</span>
                <span className="main name">{SERVICE_NAME}</span>
              </h1>
              <p className="rf-cta">
                <a className="btn" href="#contact"><span className="tag">相談は無料</span>掲載を相談する<span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></a>
              </p>
              <p className="rf-offer rf-offer-after">
                <Icon name="chk" />
                <span>先行募集中にご応募の企業は、<b>毎月の掲載料金が当面無料</b></span>
              </p>
              <p className="rf-won"><Icon name="bld" /><span><a href="https://cloudcut.lei-inc.jp/" target="_blank" rel="noopener noreferrer">CloudCut</a> の取引先など、<b>すでに<i className="num">15</i>社以上が掲載決定</b></span></p>
            </div>

            {/* メリットは2つ：紹介で経営層に届く／費用は成約してから */}
            <div className="rf-mer">
              <div className="m m1">
                <p className="no"><i>メリット1</i>紹介（リファラル）で</p>
                <p className="t"><b>経営層に</b>アプローチ</p>
                <div className="ppl" aria-hidden="true">
                  <span><Icon name="users" /><small>紹介パートナー</small></span>
                  <em>紹介</em>
                  <span className="vip"><Icon name="user" /><small>経営層</small></span>
                  <em>商談</em>
                  <span className="me"><Icon name="bld" /><small>貴社</small></span>
                </div>
                <p className="d">知人の紹介だから、最初から決裁者と話せます</p>
              </div>
              <div className="m m2">
                <p className="no"><i>メリット2</i>費用は</p>
                <p className="t"><b>成約してから</b>発生</p>
                <ol className="zero num" aria-hidden="true">
                  <li><small>掲載</small><b>0円</b></li>
                  <li><small>紹介</small><b>0円</b></li>
                  <li><small>商談</small><b>0円</b></li>
                  <li><small>提案</small><b>0円</b></li>
                  <li className="go"><small>成約</small><b>紹介料</b></li>
                </ol>
                <p className="d">商談だけでは 0円。いまなら<b>掲載料金も当面無料</b></p>
              </div>
            </div>
          </div>
        </div>

        {/* ① 紹介の流れと、費用がかかる時点。上の行＝貴社、下の行＝紹介パートナー。成約までは0円 */}
        <section className="tint" id="how">
          <div className="in">
            <div className="rf-sh">
              <h2>紹介の流れ</h2>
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

            {/* 紹介の会話の例（実在の声ではない。見本と明記）。パートナー向けページと同じ場面を、貴社の側から */}
            <div className="rf-voice">
              <p className="rf-voice-h"><u>例</u>紹介は、こんな会話から始まります</p>
              <ul>
                <li>
                  <span className="who"><Icon name="user" /><b>紹介<br />パートナー</b></span>
                  <p>経費の見直しで困っていると言っていましたよね。合いそうなサービスがあるので、話だけ聞いてみませんか。</p>
                </li>
                <li>
                  <span className="who"><Icon name="users" /><b>知り合いの<br />経営者</b></span>
                  <p>ちょうど探していたところです。来週なら時間が取れます。</p>
                </li>
                <li className="me">
                  <span className="who"><Icon name="bld" /><b>貴社</b></span>
                  <p>ご紹介ありがとうございます。ここから先の説明と提案は、私たちが行います。</p>
                </li>
              </ul>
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
              <h2>他社の紹介サービスとの違い</h2>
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
                <li><span className="ic"><Icon name="shield" /></span><div><b>即解約でも無駄がない</b><p>払うのは契約が続いた分だけ</p></div></li>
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
            <div className="rf-g3 rf-ty">
              <div className="rf-card">
                <h3>1回だけ<small>成約時のみ</small></h3>
                <div className="one num" aria-hidden="true"><span><b>50</b>万円</span></div>
                <p className="rf-ex num"><u>例</u><span>500万円 × 10%</span><b>50万円を1回</b></p>
              </div>
              <div className="rf-card">
                <h3>期間を決めて<i>例：12か月まで</i><small>毎月の利用料から</small></h3>
                <div className="up num" aria-hidden="true">
                  <span style={{ height: '28%' }}><b>6万円</b><small>3か月</small></span>
                  <span style={{ height: '50%' }}><b>12万円</b><small>6か月</small></span>
                  <span style={{ height: '72%' }}><b>18万円</b><small>9か月</small></span>
                  <span style={{ height: '94%' }}><b>24万円</b><small>12か月</small></span>
                </div>
                <p className="rf-ex num"><u>例</u><span>月10万円 × 20%</span><b>毎月2万円</b></p>
              </div>
              <div className="rf-card hot">
                <h3>契約中ずっと<em>LTV成果報酬</em><small>LTVに応じて少しずつ</small></h3>
                <div className="up num" aria-hidden="true">
                  <span style={{ height: '34%' }}><b>72万円</b><small>1年</small></span>
                  <span style={{ height: '64%' }}><b>144万円</b><small>2年</small></span>
                  <span style={{ height: '94%' }}><b>216万円</b><small>3年</small></span>
                  <em>↗</em>
                </div>
                <p className="rf-ex num"><u>例</u><span>月30万円 × 20%</span><b>毎月6万円</b></p>
              </div>
            </div>
            <p className="rf-smpl">
              <span className="smp">見本</span>棒は、紹介料の累計です。金額は見本で、実績ではありません。紹介料の率・期間・成果の条件は、掲載企業ごとに決めます。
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
                <dd>経営層とつながりのある紹介パートナーです。<b>CloudCut ですでに活動中の紹介パートナーを土台に</b>、審査後登録します。組む相手は貴社が選べます。</dd>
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
