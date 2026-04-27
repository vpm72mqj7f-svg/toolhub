'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

function toXml(obj: any, root = 'root', indent = 0): string {
  const pad = '  '.repeat(indent);
  if (obj === null || obj === undefined) return `${pad}<${root}/>`;
  if (typeof obj !== 'object') return `${pad}<${root}>${escapeXml(String(obj))}</${root}>`;
  if (Array.isArray(obj)) return obj.map(item => toXml(item, 'item', indent)).join('\n');
  const inner = Object.entries(obj).map(([k, v]) => toXml(v, k, indent + 1)).join('\n');
  return `${pad}<${root}>\n${inner}\n${pad}</${root}>`;
}

function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export default function JsonToXml({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const convert = () => {
    try { const parsed = JSON.parse(input); setOutput('<?xml version="1.0" encoding="UTF-8"?>\n' + toXml(parsed)); setError(''); }
    catch (e) { setError((e as Error).message); setOutput(''); }
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder='Paste JSON here...' rows={8} />
      <button onClick={convert} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Convert to XML</button>
      {error && <p className="text-red-600 text-sm">Error: {error}</p>}
      {output && (
        <div>
          <CopyButton text={output} />
          <pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto text-sm font-mono whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </ToolWrapper>
  );
}
