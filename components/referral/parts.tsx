// /referral 配下の3ページ（案内・申し込み・紹介パートナー）で共通に使う小さな部品。
export const ICONS = {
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
  down: 'M12 4v14M6 12l6 6 6-6',
  repeat: 'M4 12a8 8 0 0 1 13.700-5.600L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500',
  shield: 'M12 3 5 6v6c0 4.200 2.900 7.400 7 9 4.100-1.600 7-4.800 7-9V6zM9 12l2.200 2.200L15.200 10',
} as const;

export function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

// 12か月ぶんの目盛り（on = 紹介料がかかる月）
export function Months({ on, big = false, more = false }: { on: number; big?: boolean; more?: boolean }) {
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
