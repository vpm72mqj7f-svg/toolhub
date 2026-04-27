'use client';

import { useEffect, useRef } from 'react';

export function AdInContent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); } catch {}
  }, []);
  return (
    <div ref={ref} className="w-full flex justify-center my-6 min-h-[100px]">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="fluid"
        data-ad-layout-key="-6t+ct+9r-7t+ep"
      />
    </div>
  );
}
