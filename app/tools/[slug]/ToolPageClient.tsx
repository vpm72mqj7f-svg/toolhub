'use client';

import dynamic from 'next/dynamic';
import { ToolDefinition, getToolBySlug, categories } from '@/lib/tools-data';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Sidebar } from '@/components/layout/Sidebar';

const toolComponents: Record<string, React.ComponentType<{ tool: ToolDefinition }>> = {
  JsonFormatter: dynamic(() => import('@/components/tools/JsonFormatter')),
  JsonToCsv: dynamic(() => import('@/components/tools/JsonToCsv')),
  JsonToXml: dynamic(() => import('@/components/tools/JsonToXml')),
  Base64EncodeDecode: dynamic(() => import('@/components/tools/Base64EncodeDecode')),
  UrlEncodeDecode: dynamic(() => import('@/components/tools/UrlEncodeDecode')),
  HashGenerator: dynamic(() => import('@/components/tools/HashGenerator')),
  UuidGenerator: dynamic(() => import('@/components/tools/UuidGenerator')),
  LoremIpsum: dynamic(() => import('@/components/tools/LoremIpsum')),
  WordCounter: dynamic(() => import('@/components/tools/WordCounter')),
  TextCaseConverter: dynamic(() => import('@/components/tools/TextCaseConverter')),
  FindReplace: dynamic(() => import('@/components/tools/FindReplace')),
  DiffChecker: dynamic(() => import('@/components/tools/DiffChecker')),
  MetaTagGenerator: dynamic(() => import('@/components/tools/MetaTagGenerator')),
  OgTagGenerator: dynamic(() => import('@/components/tools/OgTagGenerator')),
  RobotsTxtGenerator: dynamic(() => import('@/components/tools/RobotsTxtGenerator')),
  SitemapXmlGenerator: dynamic(() => import('@/components/tools/SitemapXmlGenerator')),
  SerpPreview: dynamic(() => import('@/components/tools/SerpPreview')),
  KeywordDensityChecker: dynamic(() => import('@/components/tools/KeywordDensityChecker')),
  SeoScoreChecker: dynamic(() => import('@/components/tools/SeoScoreChecker')),
  ColorPicker: dynamic(() => import('@/components/tools/ColorPicker')),
  GradientGenerator: dynamic(() => import('@/components/tools/GradientGenerator')),
  BoxShadowGenerator: dynamic(() => import('@/components/tools/BoxShadowGenerator')),
  BorderRadiusGenerator: dynamic(() => import('@/components/tools/BorderRadiusGenerator')),
  HtmlEntity: dynamic(() => import('@/components/tools/HtmlEntity')),
  JwtDecoder: dynamic(() => import('@/components/tools/JwtDecoder')),
  HtmlToMarkdown: dynamic(() => import('@/components/tools/HtmlToMarkdown')),
};

export function ToolPageClient({ tool }: { tool: ToolDefinition }) {
  const ToolComponent = toolComponents[tool.component];
  const relatedTools = tool.relatedSlugs.map(s => getToolBySlug(s)).filter(Boolean) as ToolDefinition[];
  const catLabel = categories[tool.category]?.label || tool.category;

  return (
    <div className="flex gap-8">
      <div className="flex-1 min-w-0">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: catLabel, href: `/#${tool.category}` },
          { label: tool.title },
        ]} />
        {ToolComponent ? <ToolComponent tool={tool} /> : <p>Tool not found.</p>}

        {tool.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {tool.faqs.map((faq, i) => (
                <details key={i} className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-4">
                  <summary className="font-semibold text-zinc-900 dark:text-zinc-100 cursor-pointer">{faq.question}</summary>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
      <Sidebar tools={relatedTools} />
    </div>
  );
}
