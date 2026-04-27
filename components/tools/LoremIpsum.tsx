'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

function generate(type: 'paragraphs' | 'sentences' | 'words', count: number): string {
  if (type === 'paragraphs') return Array.from({ length: count }, () => LOREM).join('\n\n');
  if (type === 'sentences') {
    const sentences = LOREM.split('. ').filter(Boolean);
    return Array.from({ length: count }, (_, i) => sentences[i % sentences.length] + '.').join(' ');
  }
  const words = LOREM.split(/\s+/);
  return Array.from({ length: count }, (_, i) => words[i % words.length]).join(' ');
}

export default function LoremIpsum({ tool }: { tool: ToolDefinition }) {
  const [output, setOutput] = useState('');
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex items-center gap-4 flex-wrap">
        <select value={type} onChange={e => setType(e.target.value as any)} className="px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm">
          <option value="paragraphs">Paragraphs</option>
          <option value="sentences">Sentences</option>
          <option value="words">Words</option>
        </select>
        <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))} className="w-20 px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        <button onClick={() => setOutput(generate(type, count))} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Generate</button>
      </div>
      {output && (
        <div>
          <CopyButton text={output} />
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">{output}</p>
        </div>
      )}
    </ToolWrapper>
  );
}
