'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { CopyButton } from '@/components/ui/CopyButton';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { ToolDefinition } from '@/lib/tools-data';

interface Rule { userAgent: string; allow: string[]; disallow: string[] }

export default function RobotsTxtGenerator({ tool }: { tool: ToolDefinition }) {
  const [rules, setRules] = useState<Rule[]>([{ userAgent: '*', allow: ['/'], disallow: ['/admin/', '/private/'] }]);
  const [sitemap, setSitemap] = useState('https://example.com/sitemap.xml');

  const addRule = () => setRules([...rules, { userAgent: '*', allow: ['/'], disallow: [] }]);
  const removeRule = (i: number) => setRules(rules.filter((_, j) => j !== i));

  const output = rules.map(r => {
    const lines = [`User-agent: ${r.userAgent}`];
    r.allow.forEach(p => lines.push(`Allow: ${p}`));
    r.disallow.forEach(p => lines.push(`Disallow: ${p}`));
    return lines.join('\n');
  }).join('\n\n') + (sitemap ? `\n\nSitemap: ${sitemap}` : '');

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <div className="space-y-4">
        {rules.map((rule, i) => (
          <div key={i} className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <input type="text" value={rule.userAgent} onChange={e => { const r = [...rules]; r[i] = { ...r[i], userAgent: e.target.value }; setRules(r); }} placeholder="User-agent" className="px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm w-48" />
              {rules.length > 1 && <button onClick={() => removeRule(i)} className="text-red-500 text-sm hover:text-red-700">Remove</button>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium mb-1 text-zinc-500">Allow paths (one per line)</label><textarea value={rule.allow.join('\n')} onChange={e => { const r = [...rules]; r[i] = { ...r[i], allow: e.target.value.split('\n').filter(Boolean) }; setRules(r); }} rows={2} className="w-full px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono" /></div>
              <div><label className="block text-xs font-medium mb-1 text-zinc-500">Disallow paths (one per line)</label><textarea value={rule.disallow.join('\n')} onChange={e => { const r = [...rules]; r[i] = { ...r[i], disallow: e.target.value.split('\n').filter(Boolean) }; setRules(r); }} rows={2} className="w-full px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-mono" /></div>
            </div>
          </div>
        ))}
        <button onClick={addRule} className="px-3 py-1.5 text-sm rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700">+ Add Rule</button>
        <div><label className="block text-sm font-medium mb-1 text-zinc-700 dark:text-zinc-300">Sitemap URL</label><input type="text" value={sitemap} onChange={e => setSitemap(e.target.value)} className="w-full px-3 py-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm" /></div>
      </div>
      <div className="flex gap-2 mt-4"><CopyButton text={output} /><DownloadButton content={output} filename="robots.txt" /></div>
      <pre className="mt-2 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono whitespace-pre-wrap">{output}</pre>
    </ToolWrapper>
  );
}
