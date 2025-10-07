'use client';

import React, { useState } from 'react';
import * as SearchTransitions from '@/components/website/search-transitions';
import { motion } from 'motion/react';

export default function SearchTransitionsDemo() {
  const [activeExample, setActiveExample] = useState('expand');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const examples = [
    { id: 'expand', name: '展开/收起' },
    { id: 'panel', name: '结果面板' },
    { id: 'focus', name: '聚焦动画' },
    { id: 'tabs', name: '标签页过渡' },
    { id: 'history', name: '搜索历史' },
    { id: 'filter', name: '筛选面板' },
  ];

  const sampleResults = [
    'React 组件库',
    'Next.js 教程',
    'Framer Motion 动画',
    'Tailwind CSS 指南',
    'TypeScript 入门',
    'UI 设计原则',
    '响应式布局',
    '性能优化技巧',
  ];

  const renderExample = () => {
    switch (activeExample) {
      case 'expand':
        return (
          <div className="flex justify-center py-12">
            <SearchTransitions.SearchExpandCollapse />
          </div>
        );
      case 'panel':
        return (
          <div className="flex flex-col items-center py-8">
            <div className="flex items-center mb-6">
              <input
                type="text"
                placeholder="搜索..."
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
              <button
                onClick={() => {
                  setSearchResults(sampleResults);
                  setIsPanelOpen(true);
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors"
              >
                搜索
              </button>
            </div>
            <SearchTransitions.SearchResultPanel
              isOpen={isPanelOpen}
              onClose={() => setIsPanelOpen(false)}
              results={searchResults}
            />
            <p className="text-gray-600 dark:text-gray-400 mt-4">
              点击搜索按钮查看结果面板动画
            </p>
          </div>
        );
      case 'focus':
        return (
          <div className="py-12">
            <SearchTransitions.SearchFocusAnimation />
          </div>
        );
      case 'tabs':
        return (
          <div className="py-8">
            <SearchTransitions.SearchTabsTransition />
          </div>
        );
      case 'history':
        return (
          <div className="py-12">
            <SearchTransitions.SearchHistoryAnimation />
          </div>
        );
      case 'filter':
        return (
          <div className="py-8">
            <SearchTransitions.SearchFilterPanel />
          </div>
        );
      default:
        return (
          <div className="flex justify-center py-12">
            <SearchTransitions.SearchExpandCollapse />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1 
          className="text-4xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          搜索框过渡动画
        </motion.h1>
        
        <motion.p 
          className="text-lg text-center text-gray-600 dark:text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          6种不同类型的搜索框动画效果示例
        </motion.p>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex overflow-x-auto px-6">
              {examples.map((example) => (
                <button
                  key={example.id}
                  onClick={() => setActiveExample(example.id)}
                  className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeExample === example.id
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {example.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6 min-h-[400px]">
            <motion.div
              key={activeExample}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderExample()}
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4">使用说明</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>展开/收起动画：模拟移动应用中搜索框的展开和收起效果</li>
            <li>结果面板动画：展示搜索结果面板的弹出和关闭动画</li>
            <li>聚焦动画：当搜索框获得焦点时的视觉反馈动画</li>
            <li>标签页过渡：在不同搜索类别间切换时的过渡动画</li>
            <li>搜索历史动画：显示和隐藏搜索历史记录的动画效果</li>
            <li>筛选面板动画：展开和收起筛选选项面板的动画</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}