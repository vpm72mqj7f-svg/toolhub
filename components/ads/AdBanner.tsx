'use client';

import { useEffect, useRef } from 'react';

export function AdBanner() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); } catch {}
  }, []);
  return (
    <div ref={ref} className="w-full flex justify-center my-4 min-h-[90px]">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </div>
  );
}
