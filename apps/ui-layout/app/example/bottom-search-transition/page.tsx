'use client';

import React from 'react';
import { HomePageWithBottomSearch } from '@/components/website/bottom-search-transition';
import { motion } from 'motion/react';

export default function BottomSearchTransitionHome() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <HomePageWithBottomSearch />
      </motion.div>
      
      <motion.div 
        className="max-w-2xl mx-auto px-4 pb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mt-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">功能说明</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>底部搜索框会从页面底部淡入显示</li>
            <li>点击底部搜索框会跳转到搜索页面</li>
            <li>搜索页面中，搜索框会从顶部滑入</li>
            <li>搜索框自动聚焦，方便用户立即输入</li>
            <li>搜索结果会以动画形式展示</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}