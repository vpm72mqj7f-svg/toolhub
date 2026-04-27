'use client';

import { useState } from 'react';
import { ToolWrapper } from '@/components/ui/ToolWrapper';
import { TextArea } from '@/components/ui/TextArea';
import { ToolDefinition } from '@/lib/tools-data';

const STOP_WORDS = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','by','from','is','it','as','was','are','be','been','being','have','has','had','do','does','did','will','would','could','should','may','might','shall','can','this','that','these','those','i','you','he','she','we','they','me','him','her','us','them','my','your','his','its','our','their','not','no','so','if','than','then','too','very','just','about','up','out','all','each','every','both','few','more','most','other','some','such','only','own','same','also','into','through','during','before','after','above','below','between','under','again','further','once','here','there','when','where','why','how','what','which','who','whom']);

function analyze(text: string, n: number) {
  const words = text.toLowerCase().match(/\b[a-z']+\b/g) || [];
  const phrases: Record<string, number> = {};
  for (let i = 0; i <= words.length - n; i++) {
    const phrase = words.slice(i, i + n).join(' ');
    if (n === 1 && STOP_WORDS.has(phrase)) continue;
    phrases[phrase] = (phrases[phrase] || 0) + 1;
  }
  return Object.entries(phrases).sort((a, b) => b[1] - a[1]).slice(0, 30);
}

export default function KeywordDensityChecker({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState('');
  const [n, setN] = useState(1);

  const totalWords = (input.match(/\b[a-z']+\b/gi) || []).length;
  const results = input.trim() ? analyze(input, n) : [];

  return (
    <ToolWrapper title={tool.title} description={tool.description}>
      <TextArea value={input} onChange={setInput} placeholder="Paste your text content here..." rows={10} />
      <div className="flex gap-2 items-center">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Analyze:</label>
        {[1, 2, 3].map(v => (
          <button key={v} onClick={() => setN(v)} className={`px-3 py-1 text-sm rounded-md ${n === v ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>{v}-word</button>
        ))}
        <span className="text-sm text-zinc-500 ml-4">Total words: {totalWords}</span>
      </div>
      {results.length > 0 && (
        <table className="w-full text-sm">
          <thead><tr className="border-b border-zinc-200 dark:border-zinc-800"><th className="text-left py-2">Phrase</th><th className="text-right py-2">Count</th><th className="text-right py-2">Density</th></tr></thead>
          <tbody>{results.map(([phrase, count]) => (
            <tr key={phrase} className="border-b border-zinc-100 dark:border-zinc-800/50"><td className="py-1.5">{phrase}</td><td className="text-right">{count}</td><td className="text-right">{((count / totalWords) * 100).toFixed(2)}%</td></tr>
          ))}</tbody>
        </table>
      )}
    </ToolWrapper>
  );
}
