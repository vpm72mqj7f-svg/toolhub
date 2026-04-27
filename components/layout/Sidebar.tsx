import Link from 'next/link';
import { ToolDefinition } from '@/lib/tools-data';
import { AdSidebar } from '@/components/ads/AdSidebar';

export function Sidebar({ tools: relatedTools }: { tools: ToolDefinition[] }) {
  if (!relatedTools.length) return null;
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-20 space-y-6">
        <AdSidebar />
        <div>
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Related Tools</h3>
          <ul className="space-y-2">
            {relatedTools.map(t => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
