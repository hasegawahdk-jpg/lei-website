import type { Metadata } from 'next';
import ReferralForm from '@/components/referral/inquiry-form';
import { Icon } from '@/components/referral/parts';
import { Motion } from '@/components/referral/motion';
import '../referral.css';

// 紹介パートナー向けの案内＋登録フォーム（1枚）。配布用の1枚（紹介パートナー向け）の QR の行き先。
// 構成と言葉は referral-partner-v1.pdf（2026-12-07）にそろえる:
// 見出し → ①紹介の流れと紹介料を受け取る時点 → ②紹介料の型3つ → ③登録の進め方と紹介できる相手 → もとになった制度（CloudCut）→ 登録フォーム。
// 書かないこと: 紹介パートナーの人数／運営の手数料／紹介料の支払いの通り道／計測の会社の名前。載せてよい社名は CloudCut だけ。金額はすべて見本。
// 検索には出さない。
const SERVICE_NAME = 'Referral Gate';
const TITLE = `紹介パートナーのご案内｜${SERVICE_NAME}`;
const DESCRIPTION =
  '経営層とのつながりを、法人向けサービスの紹介に。役目は引き合わせまで。成約したときから紹介料を受け取れます。登録は審査制です。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/referral/partner' },
  robots: { index: false, follow: false },
  openGraph: { type: 'website', url: '/referral/partner', siteName: '株式会社LEI', locale: 'ja_JP', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function ReferralPartnerPage() {
  return (
    <div className="rf">
      <Motion />
      <header className="rf-head">
        <div className="in">
          <p className="rf-name">
            <img className="rf-brand" src="/referral/referral-gate-header-white.svg" alt={SERVICE_NAME} width={396} height={73} />
            <span className="rf-for">紹介パートナー向け</span>
          </p>
          <nav className="rf-nav" aria-label="ページ内の案内">
            <a href="#how">しくみ</a>
            <a href="#types">紹介料</a>
            <a href="#faq">よくある質問</a>
            <a className="x" href="/referral">掲載をご希望の企業の方へ</a>
          </nav>
          <a className="btn" href="#contact">紹介パートナー登録を申請する</a>
        </div>
      </header>

      <main>
        <div className="rf-hero">
          <div className="in">
            <div>
              <p className="rf-ey"><span className="rf-launch">2027年1月 公開予定</span>経営層とつながる紹介パートナーの方へ</p>
              <h1>
                <span className="pre">知人の<em>経営層</em>へサービスをつなぎ<br />
                  <em>成約・LTVベース</em>で紹介料を受け取る</span>
                <span className="main name">{SERVICE_NAME}</span>
              </h1>
              <p className="rf-cta">
                <a className="btn" href="#contact"><span className="tag">かんたん3分・無料</span>紹介パートナー登録を申請する<span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></a>
              </p>
              <p className="rf-offer rf-offer-after">
                <Icon name="chk" />
                <span><i className="ib">契約が続く間、</i><i className="ib"><b>紹介料が毎月続く案件</b>もあります</i></span>
              </p>
              <p className="rf-won"><Icon name="users" /><span><a href="https://cloudcut.lei-inc.jp/partner" target="_blank" rel="noopener noreferrer">CloudCut の紹介パートナー</a>など、<b>すでに<i className="txt">数十名</i>が事前登録済み</b></span></p>
            </div>

            {/* メリットは2つ：紹介するだけ／成約したら契約が続く間ずっと。金額は説明用の見本 */}
            <div className="rf-mer">
              <div className="m m1">
                <p className="no"><i>メリット1</i>やることは</p>
                <p className="t">知人を<b>紹介するだけ</b></p>
                <div className="ppl" aria-hidden="true">
                  <span className="me"><Icon name="user" /><small>あなた</small></span>
                  <em>紹介</em>
                  <span><Icon name="user" /><small>知人の経営層</small></span>
                  <em className="dim">商談</em>
                  <span className="co"><Icon name="bld" /><small>掲載企業</small></span>
                </div>
                <p className="d">提案・見積・契約は、掲載企業が行います</p>
              </div>
              <div className="m m2">
                <p className="no"><i>メリット2</i>成約したら</p>
                <p className="t">契約が続く間、<b>ずっと還元</b></p>
                <div className="up num" aria-hidden="true">
                  <span style={{ height: '34%' }}><b>72万円</b><small>1年</small></span>
                  <span style={{ height: '64%' }}><b>144万円</b><small>2年</small></span>
                  <span style={{ height: '94%' }}><b>216万円</b><small>3年</small></span>
                  <em>↗</em>
                </div>
                <p className="d num">例：月30万円 × 20% ＝ <b>毎月6万円</b><i className="ib">（「契約中ずっと」の案件）</i></p>
              </div>
              <p className="rf-shot-n">金額は説明用の見本で、収入の保証ではありません。</p>
            </div>
          </div>
        </div>

        {/* ① 流れ図。上の行＝掲載企業、下の行＝あなた。あなたの番は STEP 2・3 だけ */}
        <section className="tint" id="how">
          <div className="in">
            <div className="rf-sh">
              <h2>紹介の流れ</h2>
            </div>
            <div className="rf-flc">
              <div className="rf-fl pt">
                <p className="ln l1"><span><Icon name="bld" /></span>掲載企業</p>
                <p className="ln l2"><span><Icon name="user" /></span>あなた<small>紹介パートナー</small></p>
                <p className="ln l3">紹介料</p>

                <div className="bx co s1"><i>STEP 1</i><em>掲載企業</em><b>案件を掲載</b><span>条件は企業が決定</span></div>
                <span className="el e1" aria-hidden="true" />
                <div className="bx pa s2"><u>あなたがやるのは、この2つ</u><i>STEP 2</i><em>あなた</em><b>知人に紹介</b><span>専用リンクを渡す</span></div>
                <div className="bx pa s3"><i>STEP 3</i><em>あなた</em><b>商談を設定</b><span>役目はここまで</span></div>
                <span className="el e2" aria-hidden="true" />
                <div className="bx co s4"><i>STEP 4</i><em>掲載企業</em><b>商談・提案</b><span>見積・交渉も企業</span></div>
                <p className="fee0"><b className="num">まだ0円</b><span>商談の設定だけでは、紹介料は発生しません</span></p>
                <div className="bx co s5"><i>STEP 5</i><em>掲載企業</em><b>成約</b><span>紹介料が確定</span></div>
                <div className="bx pa s6 goal"><em>あなた</em><b>紹介料</b><span>成約時に受け取る</span></div>
                <p className="fee1"><b>紹介料</b></p>
                <p className="tl t1"><em aria-hidden="true">▶▶▶</em><b>契約が続く間</b></p>
                <p className="tl t2"><em aria-hidden="true">▶▶▶</em><b>紹介料も継続</b></p>
                <p className="fee2"><i>契約が続く間、紹介料は</i><b>設定により継続</b><span><a href="#types">型は3つ</a></span></p>
              </div>
            </div>

            {/* ④ 紹介の会話の例（実在の声ではない。見本と明記） */}
            <div className="rf-voice">
              <p className="rf-voice-h"><u>例</u>紹介は、こんな会話から始まります</p>
              <ul>
                <li className="me">
                  <span className="who"><Icon name="user" /><b>あなた</b></span>
                  <p>経費の見直しで困っていると言っていましたよね。合いそうなサービスがあるので、話だけ聞いてみませんか。</p>
                </li>
                <li>
                  <span className="who"><Icon name="users" /><b>知り合いの経営者</b></span>
                  <p>ちょうど探していたところです。来週なら時間が取れます。</p>
                </li>
                <li>
                  <span className="who"><Icon name="bld" /><b>掲載企業</b></span>
                  <p>ご紹介ありがとうございます。ここから先の説明と提案は、私たちが行います。</p>
                </li>
              </ul>
            </div>

            {/* ⑤ 紹介の前に、掲載企業と打ち合わせできる */}
            <p className="rf-pre">
              <span><Icon name="chat" /></span>
              <span>
                <b>大切な知り合いを紹介する前に、掲載企業の担当者と打ち合わせできます。</b>
                サービスの中身や、どんな相手に合うかを確かめてから紹介できます。
              </span>
            </p>
          </div>
        </section>

        {/* ② 紹介料の型 */}
        <section id="types">
          <div className="in">
            <div className="rf-sh">
              <h2>紹介料の型は、案件ごとに3つのどれか</h2>
            </div>
            <div className="rf-g3 rf-ty">
              <div className="rf-card">
                <h3>1回だけ<small>成約したときに、まとめて1回</small></h3>
                <div className="one num" aria-hidden="true"><span><b>50</b>万円</span></div>
                <p className="rf-ex num"><u>例</u><span>500万円 × 10%</span><b>50万円を1回</b></p>
              </div>
              <div className="rf-card">
                <h3>期間を決めて<i>例：12か月まで</i><small>決めた期間、毎月積み上がる</small></h3>
                <div className="up num" aria-hidden="true">
                  <span style={{ height: '28%' }}><b>6万円</b><small>3か月</small></span>
                  <span style={{ height: '50%' }}><b>12万円</b><small>6か月</small></span>
                  <span style={{ height: '72%' }}><b>18万円</b><small>9か月</small></span>
                  <span style={{ height: '94%' }}><b>24万円</b><small>12か月</small></span>
                </div>
                <p className="rf-ex num"><u>例</u><span>月10万円 × 20%</span><b>毎月2万円</b></p>
              </div>
              <div className="rf-card hot">
                <h3>契約中ずっと<em>LTV成果報酬</em><small>契約が続く間、ずっと積み上がる</small></h3>
                <div className="up num" aria-hidden="true">
                  <span style={{ height: '34%' }}><b>72万円</b><small>1年</small></span>
                  <span style={{ height: '64%' }}><b>144万円</b><small>2年</small></span>
                  <span style={{ height: '94%' }}><b>216万円</b><small>3年</small></span>
                  <em>↗</em>
                </div>
                <p className="rf-ex num"><u>例</u><span>月30万円 × 20%</span><b>毎月6万円</b></p>
              </div>
            </div>
            <p className="rf-smpl">棒は、受け取る紹介料の累計です。金額は説明用の見本（税抜）で、実績や収入の保証ではありません。解約されたら、そこで止まります。</p>
          </div>
        </section>

        {/* ③ 登録の進め方と、紹介できる相手 */}
        <section className="tint" id="flow">
          <div className="in">
            <div className="rf-sh">
              <h2>登録の進め方と、紹介できる相手</h2>
              <p>登録は審査制です</p>
            </div>
            <ol className="rf-steps sub">
              <li><span className="ic"><Icon name="pen" /></span><b>登録を申請</b><small>確認に3営業日ほど</small></li>
              <li><span className="ic"><Icon name="chat" /></span><b>面談・承認</b><small>オンラインで15〜20分</small></li>
              <li><span className="ic"><Icon name="doc" /></span><b>案件に応募</b><small>承認後に専用リンクを発行</small></li>
              <li className="g"><span className="ic"><Icon name="link" /></span><b>紹介を開始</b><small>流れは上の図のとおり</small></li>
            </ol>
            <ul className="rf-rl">
              <li className="ok"><span className="ic"><Icon name="chk" /></span><div><b>紹介できる相手</b><p>もともと知り合いの経営者・役員</p></div></li>
              <li className="ng"><span className="ic" aria-hidden="true">×</span><div><b>紹介できない相手</b><p>知り合いでない人／ご自身の勤め先／親族</p></div></li>
              <li><span className="ic"><Icon name="eye" /></span><div><b>掲載企業に伝わること</b><p>応募時は経験・業界・地域だけ</p></div></li>
            </ul>
          </div>
        </section>

        {/* もとになった制度。CloudCut について書くのはこの枠だけ（人数は書かない。8.5万円は脚注 ※2） */}
        <section className="rf-why rf-why-top" id="proof">
          <div className="in">
            <div className="rf-whyc">
              <div className="wl">
                <small>本サービスのもとになった制度</small>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/referral/cloudcut-logo-white.png" alt="CloudCut" width={1031} height={337} />
              </div>
              <div className="wr">
                <ul>
                  <li><Icon name="chk" /><span><b>CloudCut の紹介パートナー制度</b>が、本サービスの土台</span></li>
                  <li><Icon name="chk" /><span>役目は<b>知人の経営層のご紹介だけ</b>。平均の還元金額は<b>毎月8.5万円</b><sup>※2</sup></span></li>
                </ul>
                <p className="wn"><i aria-hidden="true">→</i><span>本サービスは、<b>この進め方</b>をほかの法人向けサービスに広げます</span></p>
              </div>
              <a className="wq" href="https://cloudcut.lei-inc.jp/partner" target="_blank" rel="noopener noreferrer">CloudCut の<br />紹介パートナー制度<Icon name="link" /></a>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="in">
            <div className="rf-sh">
              <h2>よくある質問</h2>
            </div>
            <dl className="rf-faq flat">
              <div>
                <dt>何をすればいい？</dt>
                <dd><b>知人の経営層に専用リンクを渡し、商談を設定するまで</b>です。提案・見積・契約は、掲載企業が行います。</dd>
              </div>
              <div>
                <dt>紹介料はいつ受け取れる？</dt>
                <dd><b>成約したとき</b>です。商談の設定だけでは発生しません。型は案件ごとに決まっています。</dd>
              </div>
              <div>
                <dt>社名が非公開の案件は？</dt>
                <dd>応募の時点では、社名は見えません。<b>掲載企業があなたを承諾したあと</b>に伝わります。</dd>
              </div>
              <div>
                <dt>紹介する前に、サービスを詳しく知りたい</dt>
                <dd><b>掲載企業の担当者と、事前に打ち合わせできます。</b>中身と、合う相手を確かめてから紹介してください。</dd>
              </div>
              <div>
                <dt>誰でも登録できる？</dt>
                <dd><b>審査制</b>です。経営層と日常的に接点のある方（会社役員・幹部など）が目安です。</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="rf-contact" id="contact">
          <div className="in">
            <div>
              <h2>紹介パートナーに登録する</h2>
              <p className="lead">登録は審査制です。まずは申請をお送りください。</p>
              <ul className="rf-ck">
                <li><Icon name="chk" />役目は、知人の経営層の引き合わせまで</li>
                <li><Icon name="chk" />成約したときから紹介料</li>
                <li><Icon name="chk" />申請から3営業日ほどでご連絡</li>
              </ul>
            </div>
            <ReferralForm kind="partner" />
          </div>
        </section>

        <div className="rf-x">
          <div className="in">
            <span>法人向けサービスを提供する会社さまへ</span>
            <a href="/referral">サービスを掲載したい方は、こちら →</a>
          </div>
        </div>

        <div className="rf-notes">
          <div className="in">
            <p>※ 金額は説明用の見本（税抜）で、実績や収入の保証ではありません。紹介料の条件は、案件ごとに掲載企業が決めます。日数・時間は目安です。登録の可否は当社で判断します。正式公開は2027年1Qの予定です。</p>
            <p>※2 CloudCut の紹介パートナー制度での平均（当社調べ）で、本サービスでの収入を示すものではありません。</p>
            <p>対象の目安：経営層と日常的に接点のある方（会社役員・幹部など）。資格や勤め先の決まりで紹介料を受け取れない場合があります（士業は所属会の規程、会社員は就業規則をご確認ください）。</p>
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
