'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function encode(text: string) {
  return text.replace(/[&<>"']/g, c => ENTITIES[c]);
}

function decode(text: string) {
  const el = document.createElement('textarea');
  el.innerHTML = text;
  return el.value;
}

export default function HtmlEntity({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const process = () => setOutput(mode === 'encode' ? encode(input) : decode(input));

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode('encode')} className={`px-4 py-2 rounded-md font-medium text-sm ${mode === 'encode' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-4 py-2 rounded-md font-medium text-sm ${mode === 'decode' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Decode</button>
      </div>
      <TextArea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Enter HTML to encode...' : 'Enter encoded HTML entities...'} rows={6} />
      <button onClick={process} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">{mode === 'encode' ? 'Encode' : 'Decode'}</button>
      {output && <div><CopyButton text={output} /><TextArea value={output} onChange={() => {}} readOnly rows={6} className="mt-2" /></div>}
    </ToolWrapper>
  );
}
