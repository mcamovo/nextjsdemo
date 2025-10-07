'use client';

import React, { useState } from 'react';
import * as MobileTransitions from '@/components/website/mobile-transitions';
import { motion } from 'motion/react';

export default function MobileTransitionsDemo() {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentTransition, setCurrentTransition] = useState('slide');
  
  const pages = [
    { id: 1, title: '首页', color: 'from-blue-500 to-purple-500', content: '欢迎来到首页' },
    { id: 2, title: '产品', color: 'from-green-500 to-teal-500', content: '浏览我们的产品' },
    { id: 3, title: '关于我们', color: 'from-orange-500 to-red-500', content: '了解我们的团队' },
    { id: 4, title: '联系方式', color: 'from-indigo-500 to-pink-500', content: '联系我们' },
    { id: 5, title: '设置', color: 'from-yellow-500 to-orange-500', content: '调整您的设置' },
  ];

  const renderPage = (page: typeof pages[0]) => (
    <div className={`min-h-screen bg-gradient-to-br ${page.color} flex flex-col`}>
      <header className="p-4 bg-black/10 backdrop-blur-sm">
        <h1 className="text-2xl font-bold text-white text-center">{page.title}</h1>
      </header>
      
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-white mb-4 text-center">{page.content}</h2>
          <p className="text-white/80 text-center mb-8">
            这是第 {page.id} 页，使用 {getTransitionName(currentTransition)} 过渡效果
          </p>
          
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => setCurrentPage(page.id > 1 ? page.id - 1 : pages.length)}
              className="px-6 py-3 bg-white/30 text-white rounded-full font-medium backdrop-blur-sm hover:bg-white/40 transition-colors"
            >
              上一页
            </button>
            <button 
              onClick={() => setCurrentPage(page.id < pages.length ? page.id + 1 : 1)}
              className="px-6 py-3 bg-white text-gray-800 rounded-full font-medium backdrop-blur-sm hover:bg-gray-100 transition-colors"
            >
              下一页
            </button>
          </div>
        </div>
      </div>
      
      <footer className="p-4 bg-black/10 backdrop-blur-sm text-center">
        <p className="text-white/80 text-sm">页面 {page.id} / {pages.length}</p>
      </footer>
    </div>
  );

  const getTransitionName = (transition: string) => {
    const names: Record<string, string> = {
      'slide': '滑动',
      'fade': '淡入淡出',
      'scale': '缩放',
      'flip': '翻转',
      'slide-up': '向上滑动',
      'slide-down': '向下滑动',
      'bounce': '弹跳',
      'card-stack': '卡片堆叠',
      'rotate': '旋转',
      'portal': '传送门'
    };
    return names[transition] || transition;
  };

  const renderWithTransition = (page: typeof pages[0]) => {
    const transitionProps = {
      children: renderPage(page),
      pathname: `page-${page.id}`
    };

    switch (currentTransition) {
      case 'slide':
        return <MobileTransitions.SlideTransition {...transitionProps} />;
      case 'fade':
        return <MobileTransitions.FadeTransition {...transitionProps} />;
      case 'scale':
        return <MobileTransitions.ScaleTransition {...transitionProps} />;
      case 'flip':
        return <MobileTransitions.FlipTransition {...transitionProps} />;
      case 'slide-up':
        return <MobileTransitions.SlideUpTransition {...transitionProps} />;
      case 'slide-down':
        return <MobileTransitions.SlideDownTransition {...transitionProps} />;
      case 'bounce':
        return <MobileTransitions.BounceTransition {...transitionProps} />;
      case 'card-stack':
        return <MobileTransitions.CardStackTransition {...transitionProps} />;
      case 'rotate':
        return <MobileTransitions.RotateTransition {...transitionProps} />;
      case 'portal':
        return <MobileTransitions.PortalTransition {...transitionProps} />;
      default:
        return <MobileTransitions.SlideTransition {...transitionProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* 移动端预览容器 */}
      <div className="max-w-sm mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl my-8 border-8 border-gray-800">
        <div className="h-[640px] relative overflow-hidden">
          {renderWithTransition(pages[currentPage - 1])}
        </div>
      </div>
      
      {/* 控制面板 */}
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-center text-white mb-2">移动端页面过渡效果</h1>
          <p className="text-gray-400 text-center mb-6">
            10种不同的移动端页面过渡动画示例，模仿原生移动应用体验
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <MobileTransitions.TransitionSelector 
              currentTransition={currentTransition} 
              onSelect={setCurrentTransition} 
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg"
          >
            <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">导航控制</h3>
            <div className="flex flex-wrap gap-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => setCurrentPage(page.id)}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    currentPage === page.id
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {page.title}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
        >
          <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">如何使用</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
            <li>这些过渡效果专为移动设备设计，模仿原生应用的页面切换体验</li>
            <li>每种过渡效果都可以通过简单的组件包装实现</li>
            <li>使用 AnimatePresence 和 motion 组件确保流畅的进入和退出动画</li>
            <li>可以根据页面路径或状态变化动态切换不同的过渡效果</li>
            <li>所有效果都针对移动设备进行了优化，确保性能和用户体验</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}