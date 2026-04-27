'use client';

import { useState } from 'react';
import * as Diff from 'diff';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { ToolDefinition } from '@/lib/tools-data';

export default function DiffChecker({ tool }: { tool: ToolDefinition }) {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [diff, setDiff] = useState<Diff.Change[]>([]);

  const compare = () => {
    setDiff(Diff.diffLines(left, right));
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextArea value={left} onChange={setLeft} placeholder="Original text..." rows={10} label="Original" />
        <TextArea value={right} onChange={setRight} placeholder="Modified text..." rows={10} label="Modified" />
      </div>
      <button onClick={compare} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Compare</button>
      {diff.length > 0 && (
        <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto font-mono text-sm whitespace-pre-wrap">
          {diff.map((part, i) => (
            <span key={i} className={
              part.added ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
              part.removed ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 line-through' :
              'text-zinc-700 dark:text-zinc-300'
            }>
              {part.value}
            </span>
          ))}
        </div>
      )}
    </ToolWrapper>
  );
}
