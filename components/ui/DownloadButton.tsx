'use client';

import { downloadAsFile } from '@/lib/utils';

export function DownloadButton({ content, filename, mimeType, label = 'Download' }: {
  content: string; filename: string; mimeType?: string; label?: string;
}) {
  return (
    <button
      onClick={() => downloadAsFile(content, filename, mimeType)}
      className="px-3 py-1.5 text-sm font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
    >
      {label}
    </button>
  );
}
