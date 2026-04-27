import Link from 'next/link';
import { categories } from '@/lib/tools-data';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(categories).map(([key, cat]) => (
            <div key={key}>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3">{cat.icon} {cat.label}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{cat.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link href="/" className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
            Tool<span className="text-blue-600">Hub</span>
          </Link>
          <p className="text-sm text-zinc-500">Free online tools. No signup required. All processing happens in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
