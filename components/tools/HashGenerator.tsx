'use client';

import { useState } from 'react';
import CryptoJS from 'crypto-js';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function HashGenerator({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');

  const hashes = input ? {
    MD5: CryptoJS.MD5(input).toString(),
    'SHA-1': CryptoJS.SHA1(input).toString(),
    'SHA-256': CryptoJS.SHA256(input).toString(),
    'SHA-512': CryptoJS.SHA512(input).toString(),
  } : null;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Enter text to hash..." rows={4} />
      {hashes && (
        <div className="space-y-3">
          {Object.entries(hashes).map(([algo, hash]) => (
            <div key={algo} className="flex items-center gap-3">
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 w-16">{algo}</span>
              <code className="flex-1 text-xs font-mono bg-zinc-50 dark:bg-zinc-900 px-3 py-2 rounded border border-zinc-200 dark:border-zinc-800 break-all">{hash}</code>
              <CopyButton text={hash} />
            </div>
          ))}
        </div>
      )}
    </ToolWrapper>
  );
}
