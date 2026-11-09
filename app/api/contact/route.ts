import { NextResponse } from 'next/server';

// お問い合わせフォームの送信先。Resend 経由で CONTACT_NOTIFY_TO にメール通知し、お客様にも自動返信する
// 必要な環境変数: RESEND_API_KEY / CONTACT_NOTIFY_TO / CONTACT_NOTIFY_FROM

type ContactPayload = {
  company?: string;
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  // ボット対策のダミー欄。人には見えないので、値が入っていたら送信しない
  website?: string;
};

const LIMITS = { company: 200, name: 100, email: 254, topic: 100, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  // ボットには成功したように見せて、何も送らない
  if (body.website) return NextResponse.json({ ok: true });

  const company = clean(body.company, LIMITS.company);
  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const topic = clean(body.topic, LIMITS.topic);
  const message = clean(body.message, LIMITS.message);

  if (!company || !name || !topic || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'invalid_fields' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_TO;
  const from = process.env.CONTACT_NOTIFY_FROM;
  if (!apiKey || !to || !from) {
    console.error('[contact] RESEND_API_KEY / CONTACT_NOTIFY_TO / CONTACT_NOTIFY_FROM が未設定');
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 500 });
  }

  const text = [
    `種類: ${topic}`,
    `会社名: ${company}`,
    `お名前: ${name}`,
    `メール: ${email}`,
    `メッセージ: ${message || '（なし）'}`,
    `受付: ${new Date().toISOString()}`,
  ].join('\n');

  const recipients = to.split(',').map((s) => s.trim()).filter(Boolean);
  const res = await sendMail(apiKey, {
    from,
    to: recipients,
    reply_to: email,
    subject: `【LEI】お問い合わせ：${topic}（${company}）`,
    text,
  });

  if (!res.ok) {
    console.error('[contact] Resend error', res.status, await res.text().catch(() => ''));
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  // お客様への自動返信。届かなくても受付自体は済んでいるので、失敗はログに残すだけにする
  const auto = await sendMail(apiKey, {
    from,
    to: [email],
    reply_to: recipients[0],
    subject: '【株式会社LEI】お問い合わせを受け付けました',
    text: autoReplyText({ company, name, topic, message }),
  }).catch((err) => err as Error);
  if (auto instanceof Error || !auto.ok) {
    console.error('[contact] auto-reply failed', auto instanceof Error ? auto.message : auto.status);
  }

  return NextResponse.json({ ok: true });
}

function sendMail(apiKey: string, payload: Record<string, unknown>) {
  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

function autoReplyText(v: { company: string; name: string; topic: string; message: string }) {
  return [
    `${v.company}`,
    `${v.name} 様`,
    '',
    'このたびは株式会社LEIにお問い合わせいただき、ありがとうございます。',
    '以下の内容で受け付けました。担当者より2営業日以内にご連絡いたします。',
    '',
    '――――――――――――――――',
    `お問い合わせ内容: ${v.topic}`,
    `メッセージ: ${v.message || '（なし）'}`,
    '――――――――――――――――',
    '',
    '※ このメールは自動でお送りしています。このメールにご返信いただくと担当者に届きます。',
    '※ お心当たりのない場合は、お手数ですがこのメールを破棄してください。',
    '',
    '株式会社LEI',
    'https://lei-inc.jp/',
  ].join('\n');
}
