'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { ToolDefinition } from '@/lib/tools-data';

export default function WordCounter({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');

  const chars = input.length;
  const charsNoSpaces = input.replace(/\s/g, '').length;
  const words = input.trim() ? input.trim().split(/\s+/).length : 0;
  const sentences = input.trim() ? (input.match(/[.!?]+/g) || []).length || (input.trim() ? 1 : 0) : 0;
  const paragraphs = input.trim() ? input.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
  const readingTime = Math.max(1, Math.ceil(words / 225));

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Type or paste your text here..." rows={10} />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {[
          { label: 'Characters', value: chars },
          { label: 'No Spaces', value: charsNoSpaces },
          { label: 'Words', value: words },
          { label: 'Sentences', value: sentences },
          { label: 'Paragraphs', value: paragraphs },
          { label: 'Reading Time', value: `${readingTime} min` },
        ].map(s => (
          <div key={s.label} className="text-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{s.value}</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{s.label}</div>
          </div>
        ))}
      </div>
    </ToolWrapper>
  );
}
