'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function BorderRadiusGenerator({ tool }: { tool: ToolDefinition }) {
  const [tl, setTl] = useState(16);
  const [tr, setTr] = useState(16);
  const [br, setBr] = useState(16);
  const [bl, setBl] = useState(16);
  const [unit, setUnit] = useState<'px' | '%'>('px');

  const css = `border-radius: ${tl}${unit} ${tr}${unit} ${br}${unit} ${bl}${unit};`;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-start gap-8 flex-wrap">
        <div className="w-48 h-48 bg-blue-500 shrink-0" style={{ borderRadius: `${tl}${unit} ${tr}${unit} ${br}${unit} ${bl}${unit}` }} />
        <div className="space-y-3 flex-1 min-w-[200px]">
          {([
            { label: 'Top Left', val: tl, set: setTl },
            { label: 'Top Right', val: tr, set: setTr },
            { label: 'Bottom Right', val: br, set: setBr },
            { label: 'Bottom Left', val: bl, set: setBl },
          ] as const).map(({ label, val, set }) => (
            <div key={label}><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">{label}: {val}{unit}</label><input type="range" min={0} max={unit === 'px' ? 100 : 50} value={val} onChange={e => set(Number(e.target.value))} className="w-full" /></div>
          ))}
          <div className="flex gap-2">
            <button onClick={() => setUnit('px')} className={`px-3 py-1 text-sm rounded-md ${unit === 'px' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>px</button>
            <button onClick={() => setUnit('%')} className={`px-3 py-1 text-sm rounded-md ${unit === '%' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>%</button>
          </div>
        </div>
      </div>
      <div className="mt-6"><CopyButton text={css} /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono">{css}</pre></div>
    </ToolWrapper>
  );
}
