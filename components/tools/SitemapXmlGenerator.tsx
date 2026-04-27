'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { CopyButton } from '@/components/ui/CopyButton';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ToolDefinition } from '@/lib/tools-data';

export default function SitemapXmlGenerator({ tool }: { tool: ToolDefinition }) {
  const [urls, setUrls] = useState('');
  const [changefreq, setChangefreq] = useState('monthly');
  const [priority, setPriority] = useState('0.8');

  const generate = () => {
    const lines = urls.split('\n').filter(u => u.trim());
    const entries = lines.map(url => `  <url>\n    <loc>${url.trim()}</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`).join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;
  };

  const [output, setOutput] = useState('');

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={urls} onChange={setUrls} placeholder="Enter URLs, one per line..." rows={8} />
      <div className="flex gap-4 items-center flex-wrap">
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Changefreq</label><select value={changefreq} onChange={e => setChangefreq(e.target.value)} className="px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm"><option>always</option><option>hourly</option><option>daily</option><option>weekly</option><option>monthly</option><option>yearly</option><option>never</option></select></div>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Priority</label><select value={priority} onChange={e => setPriority(e.target.value)} className="px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm"><option>1.0</option><option>0.9</option><option>0.8</option><option>0.7</option><option>0.6</option><option>0.5</option></select></div>
        <button onClick={() => setOutput(generate())} className="mt-5 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Generate Sitemap</button>
      </div>
      {output && <div className="flex gap-2 mt-2"><CopyButton text={output} /><DownloadButton content={output} filename="sitemap.xml" /><pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono whitespace-pre-wrap w-full overflow-x-auto">{output}</pre></div>}
    </ToolWrapper>
  );
}
