'use client';

import React from 'react';
import { HomeSearchBox } from '@/components/website/search-navigation';
import { motion } from 'motion/react';

export default function SearchNavigationHome() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <HomeSearchBox />
      </motion.div>
      
      <motion.div 
        className="max-w-2xl mx-auto px-4 pb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">功能说明</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>点击首页的搜索框将跳转到专门的搜索页面</li>
            <li>跳转后搜索框会自动聚焦，方便用户立即输入</li>
            <li>搜索页面带有平滑的进入动画效果</li>
            <li>支持通过浏览器后退按钮返回首页</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}