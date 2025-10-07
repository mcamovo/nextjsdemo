import React from 'react';
import { PageTransition } from '@/components/website/page-transition-example';

export default function ExampleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">示例页面</h1>
        </div>
      </header>
      <main>
        <PageTransition>
          {children}
        </PageTransition>
      </main>
    </div>
  );
}