'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function Base64EncodeDecode({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const process = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch {
      setOutput('Error: Invalid input for ' + mode + ' operation');
    }
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode('encode')} className={`px-4 py-2 rounded-md font-medium text-sm ${mode === 'encode' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Encode</button>
        <button onClick={() => setMode('decode')} className={`px-4 py-2 rounded-md font-medium text-sm ${mode === 'decode' ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>Decode</button>
      </div>
      <TextArea value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 to decode...'} rows={6} />
      <button onClick={process} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">{mode === 'encode' ? 'Encode' : 'Decode'}</button>
      {output && (
        <div>
          <CopyButton text={output} />
          <TextArea value={output} onChange={() => {}} readOnly rows={6} className="mt-2" />
        </div>
      )}
    </ToolWrapper>
  );
}
