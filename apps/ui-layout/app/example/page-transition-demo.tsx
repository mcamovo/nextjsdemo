'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PageTransition, SlideTransition, ScaleTransition, FadeTransition } from '@/components/website/page-transition-example';

const PageTransitionDemo = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [transitionType, setTransitionType] = useState('page');

  const renderContent = () => {
    switch (currentPage) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-8"
          >
            <h1 className="text-4xl font-bold mb-4">第一页</h1>
            <p className="text-xl mb-8">这是第一页的内容</p>
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-64 rounded-xl flex items-center justify-center">
              <span className="text-white text-2xl">页面 1</span>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-8"
          >
            <h1 className="text-4xl font-bold mb-4">第二页</h1>
            <p className="text-xl mb-8">这是第二页的内容</p>
            <div className="bg-gradient-to-r from-green-500 to-teal-500 h-64 rounded-xl flex items-center justify-center">
              <span className="text-white text-2xl">页面 2</span>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-8"
          >
            <h1 className="text-4xl font-bold mb-4">第三页</h1>
            <p className="text-xl mb-8">这是第三页的内容</p>
            <div className="bg-gradient-to-r from-orange-500 to-red-500 h-64 rounded-xl flex items-center justify-center">
              <span className="text-white text-2xl">页面 3</span>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  const renderTransition = () => {
    switch (transitionType) {
      case 'page':
        return <PageTransition>{renderContent()}</PageTransition>;
      case 'slide':
        return <SlideTransition>{renderContent()}</SlideTransition>;
      case 'scale':
        return <ScaleTransition>{renderContent()}</ScaleTransition>;
      case 'fade':
        return <FadeTransition>{renderContent()}</FadeTransition>;
      default:
        return <PageTransition>{renderContent()}</PageTransition>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Framer Motion 页面过渡效果示例</h1>
        
        <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">选择过渡类型</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => setTransitionType('page')}
              className={`py-2 px-4 rounded-lg transition-colors ${
                transitionType === 'page'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              默认过渡
            </button>
            <button
              onClick={() => setTransitionType('slide')}
              className={`py-2 px-4 rounded-lg transition-colors ${
                transitionType === 'slide'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              滑动过渡
            </button>
            <button
              onClick={() => setTransitionType('scale')}
              className={`py-2 px-4 rounded-lg transition-colors ${
                transitionType === 'scale'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              缩放过渡
            </button>
            <button
              onClick={() => setTransitionType('fade')}
              className={`py-2 px-4 rounded-lg transition-colors ${
                transitionType === 'fade'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              渐变过渡
            </button>
          </div>
        </div>

        <div className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">页面切换</h2>
          <div className="flex justify-center gap-4">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`py-2 px-6 rounded-lg transition-colors ${
                  currentPage === page
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                页面 {page}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {renderTransition()}
        </div>

        <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">说明</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>这些过渡效果使用 Framer Motion 实现，提供了类似 Flutter 的页面切换体验</li>
            <li>每种过渡类型都有不同的动画效果，可以根据需要选择</li>
            <li>这些组件可以直接用于 Next.js 应用程序中的页面过渡</li>
            <li>通过 AnimatePresence 组件确保退出动画正确执行</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PageTransitionDemo;