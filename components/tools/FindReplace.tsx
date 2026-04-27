'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function FindReplace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');
  const [output, setOutput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [useRegex, setUseRegex] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [matchCount, setMatchCount] = useState(0);

  const process = () => {
    try {
      let pattern: string | RegExp = find;
      if (useRegex) {
        const flags = caseSensitive ? 'g' : 'gi';
        if (wholeWord) pattern = new RegExp(`\\b${find}\\b`, flags);
        else pattern = new RegExp(find, flags);
      } else if (wholeWord) {
        const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        pattern = new RegExp(`\\b${escaped}\\b`, caseSensitive ? 'g' : 'gi');
      } else if (!caseSensitive) {
        const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        pattern = new RegExp(escaped, 'gi');
      }

      if (typeof pattern === 'string') {
        const matches = input.split(pattern).length - 1;
        setMatchCount(matches);
        setOutput(input.split(find).join(replace));
      } else {
        const matches = input.match(pattern);
        setMatchCount(matches ? matches.length : 0);
        setOutput(input.replace(pattern, replace));
      }
    } catch {
      setOutput('Error: Invalid regex pattern');
      setMatchCount(0);
    }
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Enter text..." rows={8} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input type="text" value={find} onChange={e => setFind(e.target.value)} placeholder="Find..." className="px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
        <input type="text" value={replace} onChange={e => setReplace(e.target.value)} placeholder="Replace with..." className="px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" />
      </div>
      <div className="flex gap-4 flex-wrap">
        <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} className="rounded" /> Case sensitive</label>
        <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={useRegex} onChange={e => setUseRegex(e.target.checked)} className="rounded" /> Regex</label>
        <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={wholeWord} onChange={e => setWholeWord(e.target.checked)} className="rounded" /> Whole word</label>
      </div>
      <button onClick={process} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Replace All</button>
      {output && (
        <div>
          <div className="flex gap-2 items-center"><CopyButton text={output} /><span className="text-sm text-zinc-500">{matchCount} match{matchCount !== 1 ? 'es' : ''}</span></div>
          <TextArea value={output} onChange={() => {}} readOnly rows={8} className="mt-2" />
        </div>
      )}
    </ToolWrapper>
  );
}
