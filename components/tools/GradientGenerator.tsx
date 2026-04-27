'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function GradientGenerator({ tool }: { tool: ToolDefinition }) {
  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [angle, setAngle] = useState(90);
  const [color1, setColor1] = useState('#3b82f6');
  const [color2, setColor2] = useState('#8b5cf6');

  const css = type === 'linear'
    ? `background: linear-gradient(${angle}deg, ${color1}, ${color2});`
    : `background: radial-gradient(circle, ${color1}, ${color2});`;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-start gap-8 flex-wrap">
        <div className="w-64 h-48 rounded-xl border border-zinc-200 dark:border-zinc-800 shrink-0" style={{ background: type === 'linear' ? `linear-gradient(${angle}deg, ${color1}, ${color2})` : `radial-gradient(circle, ${color1}, ${color2})` }} />
        <div className="space-y-4 flex-1 min-w-[200px]">
          <div className="flex gap-2">
            <button onClick={() => setType('linear')} className={`px-4 py-1.5 text-sm rounded-md ${type === 'linear' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Linear</button>
            <button onClick={() => setType('radial')} className={`px-4 py-1.5 text-sm rounded-md ${type === 'radial' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Radial</button>
          </div>
          {type === 'linear' && (
            <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Angle: {angle}deg</label><input type="range" min={0} max={360} value={angle} onChange={e => setAngle(Number(e.target.value))} className="w-full" /></div>
          )}
          <div className="flex gap-4">
            <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Color 1</label><input type="color" value={color1} onChange={e => setColor1(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /></div>
            <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Color 2</label><input type="color" value={color2} onChange={e => setColor2(e.target.value)} className="w-12 h-10 rounded cursor-pointer" /></div>
          </div>
        </div>
      </div>
      <div className="mt-6"><CopyButton text={css} /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono">{css}</pre></div>
    </ToolWrapper>
  );
}
