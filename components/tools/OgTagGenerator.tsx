'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function OgTagGenerator({ tool }: { tool: ToolDefinition }) {
  const [ogTitle, setOgTitle] = useState('');
  const [ogDesc, setOgDesc] = useState('');
  const [ogImage, setOgImage] = useState('');
  const [ogUrl, setOgUrl] = useState('');
  const [ogType, setOgType] = useState('website');

  const output = `<meta property="og:title" content="${ogTitle}">
<meta property="og:description" content="${ogDesc}">
<meta property="og:image" content="${ogImage}">
<meta property="og:url" content="${ogUrl}">
<meta property="og:type" content="${ogType}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${ogTitle}">
<meta name="twitter:description" content="${ogDesc}">
<meta name="twitter:image" content="${ogImage}">`;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="grid grid-cols-1 gap-4">
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Title</label><input type="text" value={ogTitle} onChange={e => setOgTitle(e.target.value)} placeholder="Your page title" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Description</label><textarea value={ogDesc} onChange={e => setOgDesc(e.target.value)} placeholder="Brief description..." rows={2} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Image URL</label><input type="text" value={ogImage} onChange={e => setOgImage(e.target.value)} placeholder="https://example.com/image.jpg" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">URL</label><input type="text" value={ogUrl} onChange={e => setOgUrl(e.target.value)} placeholder="https://example.com" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Type</label><select value={ogType} onChange={e => setOgType(e.target.value)} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm"><option>website</option><option>article</option><option>product</option><option>profile</option></select></div>
        </div>
      </div>
      {ogTitle && <div><CopyButton text={output} /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono whitespace-pre-wrap">{output}</pre></div>}
    </ToolWrapper>
  );
}
