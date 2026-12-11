'use client';

// 画面に入ったところから、ふわっと見せる（2026-12-11）。
// JS が動かないとき・動きを減らす設定のとき・印刷では、何もせずそのまま見せる。
// 最初から画面に見えている所は、隠さずにそのまま（チラつかせない）。Hero は CSS だけで動かす。
import { useEffect } from 'react';

const TARGETS = [
  'main section .rf-sh',
  '.rf-flc',
  '.rf-voice',
  '.rf-pre',
  '.rf-feat > li',
  '.rf-pm',
  '.rf-x',
  '.rf-g3 > *',
  '.rf-steps > li',
  '.rf-rl > li',
  '.rf-scs',
  '.rf-whyc',
  '.rf-smpl',
  '.rf-faq > div',
  '.rf-for',
  '.rf .up',
].join(',');

export function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const root = document.querySelector('.rf');
    if (!root) return;
    // 書体の読み込みで高さが変わるので、読み込み後に位置を測る
    let stop = () => {};
    let dead = false;
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => { if (!dead) stop = setup(root); });
    return () => { dead = true; stop(); };
  }, []);
  return null;
}

function setup(root: Element): () => void {
  const els = Array.from(root.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.closest('.rf-hero'));
  const vh = window.innerHeight;
  els.forEach((el) => {
    // 並んでいる物は少しずつずらす（4つで一巡）
    const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
    const i = Math.max(0, sibs.indexOf(el));
    el.style.setProperty('--rf-d', `${(i % 4) * 90}ms`);
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.92 && r.bottom > 0 && !el.matches('.up, .rf-flc')) el.classList.add('is-in');
  });
  root.classList.add('rf-anim');

  const show = (io: IntersectionObserver) => (entries: IntersectionObserverEntry[]) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  };
  let io: IntersectionObserver;
  io = new IntersectionObserver((en) => show(io)(en), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  // 紹介の流れの図は、4分の3ほど見えてから STEP の順に出す（端にかかっただけで終わらせない）
  let ioFlow: IntersectionObserver;
  ioFlow = new IntersectionObserver((en) => show(ioFlow)(en), { threshold: 0.75 });
  els.forEach((el) => {
    if (el.classList.contains('is-in')) return;
    (el.matches('.rf-flc') ? ioFlow : io).observe(el);
  });
  return () => { io.disconnect(); ioFlow.disconnect(); };
}
