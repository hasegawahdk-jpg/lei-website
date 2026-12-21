// 各サービスの X 投稿をトップページに載せる（SERVICE のあとの「FROM X」欄）
// X の埋め込み用エンドポイントが取得できなくなったため（2026-12 に 403）、本文と画像はサイトの中に保存して表示する。
// 投稿を入れ替えるときは、本文・日付・画像（public/images/x/<id>.jpg）をまとめて差し替える

export type XPost = {
  id: string;
  url: string;
  text: string;
  date: string;
  image?: { src: string; width: number; height: number };
};

export type XColumn = {
  service: string;
  handle: string;
  site: string;
  posts: XPost[];
};

export const X_COLUMNS: XColumn[] = [
  {
    service: 'CloudCut',
    handle: 'cloudcut_',
    site: 'https://cloudcut.lei-inc.jp/',
    posts: [
      {
        id: '2054359255940321432',
        url: 'https://x.com/cloudcut_/status/2054359255940321432',
        date: '2026-05-13',
        image: { src: '/images/x/2054359255940321432.jpg', width: 2048, height: 2048 },
        text: "@cloudcut_ です。クラウドコスト削減の最新情報を毎日発信。\n\n①料金改定・最新動向（AWS/GCP/Azure）\n②コスト削減事例（FinOps・実装パターン）\n③組織・仕組み（タグ戦略・予算管理）\n\nCTO・FinOpsエンジニア向け。20%削減を狙う情報をお届け。\n\n▶ http://cloudcut.lei-inc.jp",
      },
      {
        id: '2115058629590020373',
        url: 'https://x.com/cloudcut_/status/2115058629590020373',
        date: '2026-10-27',
        image: { src: '/images/x/2115058629590020373.jpg', width: 2048, height: 2023 },
        text: "チャットAIの請求が利用回数の割に増えていませんか。APIは毎回、過去のやり取り全体を入力として処理します。会話が長いほど1ターンの入力トークンが増え、費用も上がります。履歴は要約して渡す、古いターンは切る、ターン数に上限を置く、で入力側を抑えます。\n\n#クラウドコスト削減 #AI活用",
      },
    ],
  },
  {
    service: 'Jirei-Press',
    handle: 'jireipress_naka',
    site: 'https://jirei-press.jp/',
    posts: [
      {
        id: '2119626146199269582',
        url: 'https://x.com/jireipress_naka/status/2119626146199269582',
        date: '2026-11-09',
        image: { src: '/images/x/2119626146199269582.jpg', width: 1200, height: 675 },
        text: "【Jirei-Press〜機能紹介〜】\n取材の日程を取る代わりに、AIが会社ごとに質問を作ります。\nご本人は答えるだけ。目安は5〜8分です。",
      },
      {
        id: '2119648701769478339',
        url: 'https://x.com/jireipress_naka/status/2119648701769478339',
        date: '2026-11-09',
        image: { src: '/images/x/2119648701769478339.jpg', width: 1200, height: 675 },
        text: "【Jirei-Press〜マッチング企業紹介〜】\nアプリ広告用のAIクリエイティブ制作ツールの会社が、お試し利用と事例掲載協力先の会社を探しています。\n対象：アプリ広告を出している会社\n特徴：AIで簡単生成\n特典：1か月無償（事例掲載協力が条件）\n▶ https://jirei-press.jp/matching/list/?utm_source=x&utm_medium=post",
      },
    ],
  },
  {
    service: 'CARE CAME',
    handle: 'caretech_dx',
    site: 'https://carecame.com/',
    posts: [
      {
        id: '2054362304280686673',
        url: 'https://x.com/caretech_dx/status/2054362304280686673',
        date: '2026-05-13',
        image: { src: '/images/x/2054362304280686673.jpg', width: 2048, height: 2048 },
        text: "@caretech_dx です。介護DXの最新情報を毎日お届け。\n\n①業務効率化・人材不足対策（記録自動化・シフト最適化）\n②制度改定・補助金（介護報酬改定・LIFE）\n③AI・ロボット活用（生成AI議事録・見守り）\n\n施設経営者・施設長向け、現場に効くDX情報を発信中。",
      },
      {
        id: '2115771941067923712',
        url: 'https://x.com/caretech_dx/status/2115771941067923712',
        date: '2026-10-29',
        image: { src: '/images/x/2115771941067923712.jpg', width: 2048, height: 2023 },
        text: "インカムを入れたのに使う人が減っている。理由を聞くと「充電が切れていた」が意外に多い。①充電器の置き場所を1か所に決め、使い終えたら戻す ②予備のバッテリーか本体を1台用意する ③夜勤帯の受け渡しを申し送りに入れる。機器への不満の多くは段取りの不備です。\n\n#介護DX #介護テクノロジー",
      },
    ],
  },
];
