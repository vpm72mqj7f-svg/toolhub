'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { ToolDefinition } from '@/lib/tools-data';

function checkSeo(html: string) {
  const checks: { label: string; pass: boolean; detail: string }[] = [];
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);
  checks.push({ label: 'Title Tag', pass: !!titleMatch && titleMatch[1].length > 0, detail: titleMatch ? `"${titleMatch[1]}" (${titleMatch[1].length} chars)` : 'Missing' });
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["'](.*?)["']/i);
  checks.push({ label: 'Meta Description', pass: !!descMatch, detail: descMatch ? `${descMatch[1].length} chars` : 'Missing' });
  const h1Match = html.match(/<h1[^>]*>(.*?)<\/h1>/i);
  checks.push({ label: 'H1 Heading', pass: !!h1Match, detail: h1Match ? 'Found' : 'Missing' });
  const imgs = (html.match(/<img/gi) || []).length;
  const altImgs = (html.match(/<img[^>]+alt=["'][^"']+["']/gi) || []).length;
  checks.push({ label: 'Image Alt Tags', pass: imgs === 0 || altImgs === imgs, detail: `${altImgs}/${imgs} images have alt` });
  const wordCount = html.replace(/<[^>]*>/g, '').split(/\s+/).filter(Boolean).length;
  checks.push({ label: 'Word Count (>300)', pass: wordCount >= 300, detail: `${wordCount} words` });
  const viewport = /<meta[^>]*name=["']viewport["']/i.test(html);
  checks.push({ label: 'Viewport Meta', pass: viewport, detail: viewport ? 'Found' : 'Missing' });
  const canonical = /<link[^>]*rel=["']canonical["']/i.test(html);
  checks.push({ label: 'Canonical URL', pass: canonical, detail: canonical ? 'Found' : 'Missing' });
  const score = checks.filter(c => c.pass).length * Math.floor(100 / checks.length);
  return { checks, score: Math.min(score, 100) };
}

export default function SeoScoreChecker({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ReturnType<typeof checkSeo> | null>(null);

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Paste HTML source code here..." rows={10} />
      <button onClick={() => setResult(checkSeo(input))} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm">Check SEO Score</button>
      {result && (
        <div>
          <div className={`text-4xl font-bold ${result.score >= 80 ? 'text-green-600' : result.score >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>{result.score}/100</div>
          <div className="mt-4 space-y-2">
            {result.checks.map((c, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-xs ${c.pass ? 'bg-green-500' : 'bg-red-500'}`}>{c.pass ? '✓' : '✗'}</span>
                <span className="font-medium w-40">{c.label}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{c.detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </ToolWrapper>
  );
}
