'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function JsonFormatter({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError('');
    } catch (e) {
      setError((e as Error).message);
      setOutput('');
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError('');
    } catch (e) {
      setError((e as Error).message);
      setOutput('');
    }
  };

  const validate = () => {
    try {
      JSON.parse(input);
      setError('');
      setOutput('Valid JSON!');
    } catch (e) {
      setError((e as Error).message);
      setOutput('');
    }
  };

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Paste your JSON here..." rows={10} />
      <div className="flex gap-2 flex-wrap">
        <button onClick={format} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Format</button>
        <button onClick={minify} className="px-4 py-2 rounded-md bg-zinc-600 text-white hover:bg-zinc-700 font-medium text-sm">Minify</button>
        <button onClick={validate} className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 font-medium text-sm">Validate</button>
      </div>
      {error && <p className="text-red-600 text-sm">Error: {error}</p>}
      {output && (
        <div>
          <div className="flex gap-2 mb-2">
            <CopyButton text={output} />
            <DownloadButton content={output} filename="formatted.json" mimeType="application/json" />
          </div>
          <pre className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto text-sm font-mono whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </ToolWrapper>
  );
}
