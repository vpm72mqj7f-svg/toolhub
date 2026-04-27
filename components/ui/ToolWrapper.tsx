'use client';

import { ReactNode } from 'react';
import { AdInContent } from '@/components/ads/AdInContent';

interface ToolWrapperProps {
  title: string;
  description: string;
  children: ReactNode;
  output?: ReactNode;
}

export function ToolWrapper({ title, description, children, output }: ToolWrapperProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">{title}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">{description}</p>
      <div className="space-y-4">
        {children}
      </div>
      {output && (
        <>
          <AdInContent />
          <div className="mt-6 space-y-4">
            {output}
          </div>
        </>
      )}
    </div>
  );
}
