'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

function generateUUID(): string {
  return crypto.randomUUID();
}

export default function UuidGenerator({ tool }: { tool: ToolDefinition }) {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generate = () => {
    const list = Array.from({ length: count }, () => generateUUID());
    setUuids(list);
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Number of UUIDs:</label>
        <select value={count} onChange={e => setCount(Number(e.target.value))} className="px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm">
          {[1, 5, 10, 25, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <button onClick={generate} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Generate</button>
      </div>
      {uuids.length > 0 && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <CopyButton text={uuids.join('\n')} label="Copy All" />
          </div>
          {uuids.map((uuid, i) => (
            <div key={i} className="flex items-center gap-3">
              <code className="flex-1 text-sm font-mono bg-zinc-50 dark:bg-zinc-900 px-3 py-2 rounded border border-zinc-200 dark:border-zinc-800">{uuid}</code>
              <CopyButton text={uuid} />
            </div>
          ))}
        </div>
      )}
    </ToolWrapper>
  );
}
