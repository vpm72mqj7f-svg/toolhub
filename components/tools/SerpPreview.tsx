'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { ToolDefinition } from '@/lib/tools-data';

export default function SerpPreview({ tool }: { tool: ToolDefinition }) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [desc, setDesc] = useState('');

  const truncatedTitle = title.length > 60 ? title.slice(0, 57) + '...' : title;
  const truncatedDesc = desc.length > 160 ? desc.slice(0, 157) + '...' : desc;

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="grid gap-4">
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Page Title <span className={`text-xs ${title.length > 60 ? 'text-red-500' : 'text-zinc-400'}`}>({title.length}/60)</span></label><input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Your page title" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">URL</label><input type="text" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com/page" className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Meta Description <span className={`text-xs ${desc.length > 160 ? 'text-red-500' : 'text-zinc-400'}`}>({desc.length}/160)</span></label><textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Your meta description..." rows={3} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
      </div>

      <h3 className="text-lg font-semibold mt-8 mb-3 text-zinc-900 dark:text-zinc-50">Google Preview</h3>
      <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 max-w-[600px]">
        <div className="text-sm text-green-700 dark:text-green-400 truncate">{url || 'https://example.com'}</div>
        <div className="text-xl text-blue-700 dark:text-blue-400 hover:underline cursor-pointer leading-snug mt-0.5">{truncatedTitle || 'Page Title'}</div>
        <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{truncatedDesc || 'Your meta description will appear here...'}</div>
      </div>
    </ToolWrapper>
  );
}
