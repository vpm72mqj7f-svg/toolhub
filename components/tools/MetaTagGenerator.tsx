'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function MetaTagGenerator({ tool }: { tool: ToolDefinition }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [robots, setRobots] = useState('index, follow');
  const [viewport, setViewport] = useState('width=device-width, initial-scale=1');

  const output = `<meta charset="UTF-8">
<meta name="viewport" content="${viewport}">
<meta name="description" content="${description}">
<meta name="author" content="${author}">
<meta name="robots" content="${robots}">
<title>${title}</title>`;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="grid grid-cols-1 gap-4">
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Page Title</label><input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="My Awesome Website" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Description</label><textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="A brief description of your page..." rows={2} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Author</label><input type="text" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author name" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Robots</label><select value={robots} onChange={e => setRobots(e.target.value)} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm"><option>index, follow</option><option>noindex, follow</option><option>index, nofollow</option><option>noindex, nofollow</option></select></div>
          <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Viewport</label><input type="text" value={viewport} onChange={e => setViewport(e.target.value)} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        </div>
      </div>
      {(title || description) && (
        <div><CopyButton text={output} /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono whitespace-pre-wrap">{output}</pre></div>
      )}
    </ToolWrapper>
  );
}
