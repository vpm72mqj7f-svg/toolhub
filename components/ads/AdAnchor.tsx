'use client';

import { useEffect, useRef } from 'react';

export function AdAnchor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); } catch {}
  }, []);
  return (
    <div ref={ref} className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 min-h-[50px] flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="anchor"
      />
    </div>
  );
}
