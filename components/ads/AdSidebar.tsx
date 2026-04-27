'use client';

import { useEffect, useRef } from 'react';

export function AdSidebar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); } catch {}
  }, []);
  return (
    <div ref={ref} className="w-full min-h-[250px] flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="rectangle"
      />
    </div>
  );
}
