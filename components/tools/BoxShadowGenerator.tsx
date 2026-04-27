'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function BoxShadowGenerator({ tool }: { tool: ToolDefinition }) {
  const [x, setX] = useState(4);
  const [y, setY] = useState(4);
  const [blur, setBlur] = useState(12);
  const [spread, setSpread] = useState(0);
  const [color, setColor] = useState('#000000');
  const [opacity, setOpacity] = useState(25);
  const [inset, setInset] = useState(false);

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha / 100})`;
  };

  const css = `box-shadow: ${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${hexToRgba(color, opacity)};`;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-start gap-8 flex-wrap">
        <div className="w-48 h-48 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0" style={{ boxShadow: `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${hexToRgba(color, opacity)}` }} />
        <div className="space-y-3 flex-1 min-w-[200px]">
          {[
            { label: 'Offset X', val: x, set: setX, min: -50, max: 50 },
            { label: 'Offset Y', val: y, set: setY, min: -50, max: 50 },
            { label: 'Blur', val: blur, set: setBlur, min: 0, max: 100 },
            { label: 'Spread', val: spread, set: setSpread, min: -50, max: 50 },
          ].map(({ label, val, set, min, max }) => (
            <div key={label}><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">{label}: {val}px</label><input type="range" min={min} max={max} value={val} onChange={e => set(Number(e.target.value))} className="w-full" /></div>
          ))}
          <div className="flex gap-4 items-end">
            <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Color</label><input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /></div>
            <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Opacity: {opacity}%</label><input type="range" min={0} max={100} value={opacity} onChange={e => setOpacity(Number(e.target.value))} className="w-32" /></div>
            <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={inset} onChange={e => setInset(e.target.checked)} /> Inset</label>
          </div>
        </div>
      </div>
      <div className="mt-6"><CopyButton text={css} /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono">{css}</pre></div>
    </ToolWrapper>
  );
}
