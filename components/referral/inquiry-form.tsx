'use client';

import { useState } from 'react';

// 掲載の相談フォーム。送信先はサイト共通の /api/contact（info 宛の通知とお客様への自動返信）。
// API は「種類・会社名・お名前・メール・メッセージ」しか受けないので、サービスのURLはメッセージの先頭に入れて送る。
const TOPIC = 'サービス掲載のご相談（紹介の販路）';

export default function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: d.company,
          name: d.name,
          email: d.email,
          topic: TOPIC,
          message: `掲載したいサービス: ${d.service?.trim() || '（未記入）'}\n\n${d.message ?? ''}`.trim(),
          website: d.website,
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
      <div>
        {/* ボット対策のダミー欄（人には見えない） */}
        <div className="hp" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label htmlFor="rf-company">会社名<em>必須</em></label>
        <input id="rf-company" name="company" required maxLength={200} autoComplete="organization" />
      </div>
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
        <label htmlFor="rf-service">掲載したいサービス（名前かURL）<i>任意</i></label>
        <input id="rf-service" name="service" maxLength={300} />
      </div>
      <div>
        <label htmlFor="rf-message">聞きたいこと<i>任意</i></label>
        <textarea id="rf-message" name="message" maxLength={4000} />
      </div>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? '送信中…' : '掲載を相談する'}
      </button>
      <p role="status" aria-live="polite" className={`st${status === 'sent' ? ' ok' : status === 'error' ? ' ng' : ''}`}>
        {status === 'sent'
          ? '受け付けました。2営業日以内に、担当者からメールでご連絡します。'
          : status === 'error'
            ? '送信できませんでした。お手数ですが info@lei-inc.jp まで直接ご連絡ください。'
            : '2営業日以内に、担当者からメールでご連絡します。'}
      </p>
    </form>
  );
}
