// 各サービスの X 投稿をトップページに載せる（SERVICE のあとの「FROM X」欄）
// 投稿は手で選んで固定する。入れ替えるときは id を差し替えるだけでよい
// 本文・画像は X の埋め込み用の公開エンドポイントから取得し、1日ごとに更新する

export type XAccount = {
  service: string;
  handle: string;
  site: string;
  ids: string[];
};

export const X_ACCOUNTS: XAccount[] = [
  {
    service: 'CloudCut',
    handle: 'cloudcut_',
    site: 'https://cloudcut.lei-inc.jp/',
    ids: ['2054359255940321432', '2115058629590020373'],
  },
  {
    service: 'Jirei-Press',
    handle: 'jireipress_naka',
    site: 'https://jirei-press.jp/',
    ids: ['2119626146199269582', '2119648701769478339'],
  },
  {
    service: 'CARE CAME',
    handle: 'caretech_dx',
    site: 'https://carecame.com/',
    ids: ['2054362304280686673', '2115771941067923712'],
  },
];

export type XPost = {
  id: string;
  url: string;
  text: string;
  date: string;
  image?: { src: string; width: number; height: number };
};

export type XColumn = XAccount & { posts: XPost[] };

// react-tweet などと同じ、埋め込み用エンドポイントのトークン計算
const tokenFor = (id: string) =>
  ((Number(id) / 1e15) * Math.PI).toString(36).replace(/(0+|\.)/g, '');

async function fetchPost(handle: string, id: string): Promise<XPost> {
  const url = `https://x.com/${handle}/status/${id}`;
  try {
    const res = await fetch(
      `https://cdn.syndication.twimg.com/tweet-result?id=${id}&token=${tokenFor(id)}&lang=ja`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) throw new Error(String(res.status));
    const j = await res.json();
    const m = j.mediaDetails?.find((d: { type: string }) => d.type === 'photo');
    return {
      id,
      url,
      // 末尾の t.co リンクは画面では意味がないので外す
      text: String(j.text ?? '').replace(/\s*https:\/\/t\.co\/\S+/g, '').trim(),
      date: j.created_at ? new Date(j.created_at).toISOString().slice(0, 10) : '',
      image: m
        ? { src: m.media_url_https, width: m.original_info?.width ?? 1200, height: m.original_info?.height ?? 675 }
        : undefined,
    };
  } catch (err) {
    // 取得できないときも「X で見る」だけのカードとして出す
    console.error('[x-posts]', id, err);
    return { id, url, text: '', date: '' };
  }
}

export async function getXColumns(): Promise<XColumn[]> {
  return Promise.all(
    X_ACCOUNTS.map(async (a) => ({
      ...a,
      posts: await Promise.all(a.ids.map((id) => fetchPost(a.handle, id))),
    })),
  );
}
