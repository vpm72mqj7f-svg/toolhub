'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

function decodeJwt(token: string) {
  try {
    const parts = token.trim().split('.');
    if (parts.length < 2) return { error: 'Invalid JWT format' };
    const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    let expired = false;
    if (payload.exp) expired = Date.now() / 1000 > payload.exp;
    return { header, payload, expired };
  } catch { return { error: 'Failed to decode JWT' }; }
}

export default function JwtDecoder({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ header?: object; payload?: object; expired?: boolean; error?: string } | null>(null);

  const decode = () => setResult(decodeJwt(input));

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Paste JWT token here (e.g., eyJhbGciOi...)" rows={4} />
      <button onClick={decode} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Decode</button>
      {result?.error && <p className="text-red-600 text-sm">{result.error}</p>}
      {result?.header && (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-1">Header</h3>
            <div className="flex gap-2"><CopyButton text={JSON.stringify(result.header, null, 2)} /><pre className="flex-1 p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-sm font-mono overflow-x-auto">{JSON.stringify(result.header, null, 2)}</pre></div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">Payload {result.expired !== undefined && (result.expired ? <span className="text-red-500">(EXPIRED)</span> : <span className="text-green-500">(Valid)</span>)}</h3>
            <div className="flex gap-2"><CopyButton text={JSON.stringify(result.payload, null, 2)} /><pre className="flex-1 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-sm font-mono overflow-x-auto">{JSON.stringify(result.payload, null, 2)}</pre></div>
          </div>
        </div>
      )}
    </ToolWrapper>
  );
}
