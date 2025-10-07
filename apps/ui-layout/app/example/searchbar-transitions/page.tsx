'use client';

import React, { useState } from 'react';
import * as SearchTransitions from '@/components/website/searchbar-transitions';
import { motion } from 'motion/react';

export default function SearchbarTransitionsDemo() {
  const [activeTransition, setActiveTransition] = useState('scale');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<string[]>([]);

  const transitions = [
    { id: 'scale', name: '缩放聚焦' },
    { id: 'slide', name: '顶部滑入' },
    { id: 'blur', name: '模糊背景' },
    { id: 'flip', name: '卡片翻转' },
  ];

  const handleSearch = (query: string) => {
    // 模拟搜索结果
    const results = [
      `搜索结果 1: ${query}`,
      `搜索结果 2: ${query}`,
      `搜索结果 3: ${query}`,
      `搜索结果 4: ${query}`,
      `搜索结果 5: ${query}`,
    ];
    setSearchResults(results);
    setIsSearchOpen(false);
  };

  const renderSearchBar = () => {
    const props = {
      isOpen: isSearchOpen,
      onClose: () => setIsSearchOpen(false),
      onSearch: handleSearch
    };

    switch (activeTransition) {
      case 'scale':
        return <SearchTransitions.ScaleFocusSearchBar {...props} />;
      case 'slide':
        return <SearchTransitions.SlideDownSearchBar {...props} />;
      case 'blur':
        return <SearchTransitions.BlurFocusSearchBar {...props} />;
      case 'flip':
        return <SearchTransitions.FlipFocusSearchBar {...props} />;
      default:
        return <SearchTransitions.ScaleFocusSearchBar {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1 
          className="text-4xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          搜索框聚焦过渡效果
        </motion.h1>
        
        <motion.p 
          className="text-lg text-center text-gray-600 dark:text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          4种不同风格的搜索框聚焦动画效果
        </motion.p>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex overflow-x-auto px-6">
              {transitions.map((transition) => (
                <button
                  key={transition.id}
                  onClick={() => setActiveTransition(transition.id)}
                  className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTransition === transition.id
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {transition.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(true)}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transition-colors font-medium"
              >
                打开搜索框
              </motion.button>
            </div>

            {renderSearchBar()}

            {searchResults.length > 0 && (
              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">搜索结果</h3>
                <div className="space-y-3">
                  {searchResults.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg"
                    >
                      {result}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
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
            <li><strong>缩放聚焦</strong> - 搜索框从中心缩放出现，带有轻微的弹性动画</li>
            <li><strong>顶部滑入</strong> - 搜索框从屏幕顶部滑入，适合移动设备</li>
            <li><strong>模糊背景</strong> - 带有背景模糊效果的模态框式搜索框</li>
            <li><strong>卡片翻转</strong> - 3D翻转效果的搜索框，视觉冲击力强</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}