'use client';

import React from 'react';
import { LEI } from './brand';
import { Reveal } from './reveal';
import { SectionLabel, IconArrow, IconX } from './lp-shared';
import type { Device } from './use-device';
import type { XColumn, XPost } from '@/lib/x-posts';

function PostCard({ p, isSP }: { p: XPost; isSP: boolean }) {
  return (
    <a href={p.url} target="_blank" rel="noreferrer" style={{
      display: 'flex', flexDirection: 'column',
      background: '#fff', border: `1px solid ${LEI.line}`, borderRadius: 16,
      overflow: 'hidden', color: LEI.ink,
      boxShadow: '0 1px 2px rgba(10,31,58,0.04)',
    }}>
      {/* 投稿ごとに画像の比率が違うので、枠を同じ比率にそろえて左上を基準に切り抜く（横長の画像は文字が左にあるため） */}
      <div style={{ aspectRatio: '4 / 3', background: LEI.bone, borderBottom: `1px solid ${LEI.line}`, overflow: 'hidden' }}>
        {p.image && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={p.image.src} alt="" loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top', display: 'block' }}/>
        )}
      </div>
      <div style={{ padding: isSP ? 16 : 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <p style={{
          margin: 0, fontSize: isSP ? 12.5 : 13, lineHeight: 1.75, color: LEI.body,
          // 3行分の高さを確保して、横に並ぶカードの高さをそろえる
          minHeight: '5.25em',
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{p.text.replace(/\n+/g, ' ') || 'Xで投稿を見る'}</p>
        <div style={{
          marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          fontSize: 11, color: LEI.muted,
        }}>
          <span className="lp-en">{p.date.replaceAll('-', '.')}</span>
          <span className="lp-en" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontWeight: 700, letterSpacing: '0.16em', color: LEI.tealDk,
          }}>
            VIEW ON <IconX size={11} color={LEI.tealDk}/>
          </span>
        </div>
      </div>
    </a>
  );
}

export function XFeed({ device, columns }: { device: Device; columns: XColumn[] }) {
  const isSP = device === 'sp';
  if (columns.length === 0) return null;
  return (
    <section id="x" style={{
      padding: isSP ? '72px 0' : '128px 0', background: LEI.paper, color: LEI.ink,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: isSP ? '0 20px' : '0 56px' }}>
        <Reveal><SectionLabel index="02" label="FROM X"/></Reveal>
        <Reveal as="h2" delay={120} className="lp-jp" style={{
          marginTop: isSP ? 18 : 28, marginBottom: isSP ? 12 : 16,
          fontSize: isSP ? 24 : 'clamp(28px, 3.2vw, 40px)',
          fontWeight: 800, lineHeight: 1.4,
        }}>
          各サービスの<span style={{ color: LEI.teal }}>発信</span>
        </Reveal>
        <Reveal as="p" delay={200} style={{
          margin: 0, marginBottom: isSP ? 32 : 56,
          fontSize: isSP ? 13 : 15, lineHeight: 1.9, color: LEI.body,
        }}>
          クラウドコスト・導入事例・介護DXの最新情報を、各サービスのXアカウントで発信しています。
        </Reveal>

        <div style={{
          display: 'grid',
          gridTemplateColumns: isSP ? '1fr' : 'repeat(3, minmax(0,1fr))',
          gap: isSP ? 40 : 28, alignItems: 'start',
        }}>
          {columns.map((c, i) => (
            <Reveal key={c.handle} delay={isSP ? 0 : i * 120} style={{ display: 'grid', gap: 14 }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                paddingBottom: 12, borderBottom: `1px solid ${LEI.line}`,
              }}>
                <div style={{ minWidth: 0 }}>
                  <a href={c.site} target="_blank" rel="noreferrer" className="lp-en" style={{
                    display: 'block', fontSize: isSP ? 16 : 18, fontWeight: 800, color: LEI.ink,
                  }}>{c.service}</a>
                  <span className="lp-en" style={{ fontSize: 12, color: LEI.muted }}>@{c.handle}</span>
                </div>
                <a href={`https://x.com/${c.handle}`} target="_blank" rel="noreferrer" style={{
                  flex: '0 0 auto',
                  padding: '8px 14px', borderRadius: 999,
                  background: LEI.ink, color: '#fff',
                  fontSize: 12, fontWeight: 700,
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                }}>
                  <IconX size={12} color="#fff"/> フォロー <IconArrow size={12} color="#fff"/>
                </a>
              </div>
              {c.posts.map((p) => <PostCard key={p.id} p={p} isSP={isSP}/>)}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
