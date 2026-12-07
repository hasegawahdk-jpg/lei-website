'use client';

import { useState } from 'react';

// /referral 配下のフォーム（掲載企業の問い合わせ／紹介パートナーの登録申請）。
// 送信先はサイト共通の /api/contact（info 宛の通知と、送った人への自動返信）。
// API は「種類・会社名・お名前・メール・メッセージ」しか受けないので、ほかの項目はメッセージにまとめて送る。
// 項目は 2026-12-07 の依頼メモのとおり。
type Kind = 'company' | 'partner';

const TEXT = {
  company: {
    topic: 'サービス掲載のお問い合わせ（紹介の販路）',
    button: '問い合わせをする',
    idle: '2営業日以内に、担当よりメールでご連絡します。',
    sent: 'お問い合わせありがとうございます。2営業日以内に、担当よりメールでご連絡します。',
  },
  partner: {
    topic: '紹介パートナーの登録申請',
    button: '紹介パートナー登録を申請する',
    idle: '内容を確認し、3営業日ほどでメールでご連絡します。',
    sent: 'ご登録の申請ありがとうございます。内容を確認し、3営業日ほどでメールでご連絡します。',
  },
} as const;

const v = (s?: string) => s?.trim() || '（未記入）';

export default function ReferralForm({ kind }: { kind: Kind }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const t = TEXT[kind];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const message =
      kind === 'company'
        ? [
            `サービス名: ${v(d.service)}`,
            `サービスのURL: ${v(d.url)}`,
            `想定の紹介単価: ${v(d.price)}`,
            '',
            'すでにある紹介プログラムの詳細:',
            v(d.program),
          ].join('\n')
        : [
            '経営層との接点:',
            v(d.reach),
            '',
            `リンク1: ${v(d.link1)}`,
            `リンク2: ${v(d.link2)}`,
            `リンク3: ${v(d.link3)}`,
          ].join('\n');
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: d.company,
          name: d.name,
          email: d.email,
          topic: t.topic,
          message,
          website: d.rf_check,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="rf-form" onSubmit={onSubmit}>
      {/* ボット対策のダミー欄（人には見えない）。欄の名前を website にすると、ブラウザやパスワード管理の自動入力が
          URL を入れてしまい、本物の送信が黙って捨てられる。自動入力が拾わない名前にして、API へは website として渡す */}
      <div className="hp" aria-hidden="true">
        <input name="rf_check" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-form-type="other" />
      </div>

      {kind === 'company' ? (
        <>
          <div>
            <label htmlFor="rf-company">会社名<em>必須</em></label>
            <input id="rf-company" name="company" required maxLength={200} autoComplete="organization" />
          </div>
          <div className="row2">
            <div>
              <label htmlFor="rf-name">ご担当者のお名前<em>必須</em></label>
              <input id="rf-name" name="name" required maxLength={100} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="rf-email">メールアドレス<em>必須</em></label>
              <input id="rf-email" name="email" type="email" required maxLength={254} autoComplete="email" />
            </div>
          </div>
          <div className="row2">
            <div>
              <label htmlFor="rf-service">サービス名<em>必須</em></label>
              <input id="rf-service" name="service" required maxLength={200} />
            </div>
            <div>
              <label htmlFor="rf-url">サービスの URL<em>必須</em></label>
              <input id="rf-url" name="url" required maxLength={300} inputMode="url" autoCapitalize="none" placeholder="https://" />
            </div>
          </div>
          <div>
            <label htmlFor="rf-price">想定の紹介単価<i>任意</i></label>
            <input id="rf-price" name="price" maxLength={300} placeholder="例：月額の20%を12か月／成約1件で10万円" />
          </div>
          <div>
            <label htmlFor="rf-program">すでにある紹介プログラムの詳細<i>任意</i></label>
            <textarea id="rf-program" name="program" maxLength={3000} placeholder="例：紹介料の条件、対象のお客さま、いまの紹介の件数" />
          </div>
        </>
      ) : (
        <>
          <div className="row2">
            <div>
              <label htmlFor="rf-name">お名前<em>必須</em></label>
              <input id="rf-name" name="name" required maxLength={100} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="rf-email">メールアドレス<em>必須</em></label>
              <input id="rf-email" name="email" type="email" required maxLength={254} autoComplete="email" />
            </div>
          </div>
          <div>
            <label htmlFor="rf-company">ご所属・肩書き<em>必須</em></label>
            <input id="rf-company" name="company" required maxLength={200} autoComplete="organization" placeholder="例：〇〇株式会社 取締役／フリーランス（経営顧問）" />
            <p className="hint">会社にお勤めでない方は、「フリーランス」「顧問」「個人事業主」などとご記入ください。</p>
          </div>
          <div>
            <label htmlFor="rf-reach">経営層との接点<em>必須</em></label>
            <textarea id="rf-reach" name="reach" required maxLength={3000} placeholder="例：どんな業界の、どんな立場の方と、どういうつながりがあるか" />
          </div>
          <div>
            <label htmlFor="rf-link1">SNS などのリンク<i>任意・3つまで</i></label>
            <div className="links">
              <input id="rf-link1" name="link1" maxLength={300} inputMode="url" autoCapitalize="none" placeholder="LinkedIn・X・Facebook・note・会社の紹介ページなど" />
              <input name="link2" maxLength={300} inputMode="url" autoCapitalize="none" aria-label="SNS などのリンク 2" />
              <input name="link3" maxLength={300} inputMode="url" autoCapitalize="none" aria-label="SNS などのリンク 3" />
            </div>
          </div>
          <p className="nt">登録は審査制です。資格やお勤め先の決まりにより、紹介料を受け取れない場合があります。</p>
        </>
      )}

      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? '送信中…' : t.button}
      </button>
      <p role="status" aria-live="polite" className={`st${status === 'sent' ? ' ok' : status === 'error' ? ' ng' : ''}`}>
        {status === 'sent'
          ? t.sent
          : status === 'error'
            ? '送信できませんでした。お手数ですが info@lei-inc.jp まで直接ご連絡ください。'
            : t.idle}
      </p>
    </form>
  );
}
