'use client';

import { useLayoutEffect, useState } from 'react';

export type Device = 'pc' | 'sp';

export function useDevice(breakpoint = 768): Device {
  const [device, setDevice] = useState<Device>('pc');

  // useLayoutEffect にして、画面に描く前にスマホ用へ切り替える
  useLayoutEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setDevice(mql.matches ? 'sp' : 'pc');
    update();
    document.documentElement.setAttribute('data-lp-ready', '');
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [breakpoint]);

  return device;
}
