'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ToolDefinition } from '@/lib/tools-data';

function jsonToCsv(json: string): string {
  const data = JSON.parse(json);
  const arr = Array.isArray(data) ? data : [data];
  if (!arr.length) return '';
  const headers = Object.keys(arr[0]);
  const rows = arr.map(obj => headers.map(h => {
    const val = obj[h];
    if (val === null || val === undefined) return '';
    const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
    return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str.replace(/"/g, '""')}"` : str;
  }).join(','));
  return [headers.join(','), ...rows].join('\n');
}

export default function JsonToCsv({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const convert = () => {
    try { setOutput(jsonToCsv(input)); setError(''); }
    catch (e) { setError((e as Error).message); setOutput(''); }
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder='Paste JSON array here, e.g. [{"name":"John","age":30}]' rows={8} />
      <button onClick={convert} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Convert to CSV</button>
      {error && <p className="text-red-600 text-sm">Error: {error}</p>}
      {output && (
        <div>
          <div className="flex gap-2 mb-2"><CopyButton text={output} /><DownloadButton content={output} filename="data.csv" mimeType="text/csv" /></div>
          <TextArea value={output} onChange={() => {}} readOnly rows={8} />
        </div>
      )}
    </ToolWrapper>
  );
}
