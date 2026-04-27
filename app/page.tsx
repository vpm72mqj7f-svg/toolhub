import Link from 'next/link';
import { tools, categories, getToolsByCategory } from '@/lib/tools-data';

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto">
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          Free Online Tools for Developers, SEOs & Designers
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          25+ free browser-based tools. No signup, no server processing. Your data stays in your browser.
        </p>
      </section>

      {Object.entries(categories).map(([key, cat]) => {
        const categoryTools = getToolsByCategory(key);
        return (
          <section key={key} id={key} className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
              {cat.icon} {cat.label}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">{cat.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryTools.map(tool => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="block p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{tool.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">{tool.description}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="py-12 text-center border-t border-zinc-200 dark:border-zinc-800 mt-12">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          Why ToolHub?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div>
            <h3 className="font-semibold mb-2">100% Free</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">All tools are completely free with no signup or account required.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Privacy First</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">All processing happens in your browser. Your data never leaves your device.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Instant Results</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">No waiting for servers. Get results instantly as you type or click.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
