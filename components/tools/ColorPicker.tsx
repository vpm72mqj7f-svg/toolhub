'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorPicker({ tool }: { tool: ToolDefinition }) {
  const [hex, setHex] = useState('#3b82f6');
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const formats = {
    HEX: hex,
    RGB: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    HSL: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-start gap-8 flex-wrap">
        <div className="flex flex-col items-center gap-4">
          <input type="color" value={hex} onChange={e => setHex(e.target.value)} className="w-40 h-40 rounded-lg cursor-pointer border-0" />
          <div className="w-40 h-20 rounded-lg border border-zinc-200 dark:border-zinc-800" style={{ backgroundColor: hex }} />
        </div>
        <div className="space-y-3 flex-1 min-w-[200px]">
          {Object.entries(formats).map(([fmt, val]) => (
            <div key={fmt} className="flex items-center gap-3">
              <span className="text-sm font-semibold w-10 text-zinc-700 dark:text-zinc-300">{fmt}</span>
              <code className="flex-1 text-sm font-mono px-3 py-2 rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">{val}</code>
              <CopyButton text={val} />
            </div>
          ))}
          <div className="mt-4"><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Enter HEX</label><input type="text" value={hex} onChange={e => /^#[0-9a-fA-F]{0,6}$/.test(e.target.value) && setHex(e.target.value)} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono" /></div>
        </div>
      </div>
    </ToolWrapper>
  );
}
