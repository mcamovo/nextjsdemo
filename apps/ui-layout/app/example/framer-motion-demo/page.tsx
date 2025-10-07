'use client';

import React, { useState } from 'react';
import * as FMExamples from '@/components/website/framer-motion-examples';
import { motion } from 'motion/react';

export default function FramerMotionDemo() {
  const [activeTab, setActiveTab] = useState('page-transition');
  
  const examples = [
    { id: 'page-transition', name: '页面过渡' },
    { id: 'card-hover', name: '卡片悬停' },
    { id: 'draggable', name: '拖拽元素' },
    { id: 'animated-list', name: '列表动画' },
    { id: 'modal', name: '模态框' },
    { id: 'loading', name: '加载动画' },
    { id: 'text-reveal', name: '文字动画' },
    { id: 'path-drawing', name: '路径绘制' },
    { id: 'parallax', name: '视差效果' },
  ];

  const renderExample = () => {
    switch (activeTab) {
      case 'page-transition':
        return (
          <div className="space-y-8">
            <FMExamples.MultiTransitionPage pathname={activeTab} variant="fade">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-8 rounded-xl text-white">
                <h2 className="text-2xl font-bold mb-2">淡入淡出过渡</h2>
                <p>这是使用淡入淡出效果的页面过渡示例</p>
              </div>
            </FMExamples.MultiTransitionPage>
            
            <FMExamples.MultiTransitionPage pathname={activeTab} variant="slide">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-8 rounded-xl text-white">
                <h2 className="text-2xl font-bold mb-2">滑动过渡</h2>
                <p>这是使用滑动效果的页面过渡示例</p>
              </div>
            </FMExamples.MultiTransitionPage>
            
            <FMExamples.MultiTransitionPage pathname={activeTab} variant="scale">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 rounded-xl text-white">
                <h2 className="text-2xl font-bold mb-2">缩放过渡</h2>
                <p>这是使用缩放效果的页面过渡示例</p>
              </div>
            </FMExamples.MultiTransitionPage>
          </div>
        );
      case 'card-hover':
        return (
          <div className="flex flex-wrap gap-6 justify-center">
            <FMExamples.CardHoverEffect />
            <FMExamples.CardHoverEffect />
            <FMExamples.CardHoverEffect />
          </div>
        );
      case 'draggable':
        return (
          <div className="flex justify-center items-center h-64">
            <FMExamples.DraggableBox />
          </div>
        );
      case 'animated-list':
        return <FMExamples.AnimatedList />;
      case 'modal':
        return <FMExamples.AnimatedModal />;
      case 'loading':
        return (
          <div className="flex flex-col items-center">
            <FMExamples.LoadingSpinner />
            <p className="mt-4">加载中...</p>
          </div>
        );
      case 'text-reveal':
        return <FMExamples.TextReveal />;
      case 'path-drawing':
        return <FMExamples.AnimatedPath />;
      case 'parallax':
        return <FMExamples.ParallaxCard />;
      default:
        return <FMExamples.CardHoverEffect />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1 
          className="text-4xl font-bold text-center mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Framer Motion 动画示例
        </motion.h1>
        
        <motion.p 
          className="text-lg text-center text-gray-600 dark:text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          探索各种使用 Framer Motion 创建的动画效果
        </motion.p>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex overflow-x-auto px-6">
              {examples.map((example) => (
                <button
                  key={example.id}
                  onClick={() => setActiveTab(example.id)}
                  className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === example.id
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  {example.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6 min-h-[400px] flex items-center justify-center">
            <motion.div
              key={activeTab}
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
          className="mt-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4">如何使用这些示例</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>所有示例都使用 Framer Motion 构建，已在项目中集成</li>
            <li>复制所需的组件代码到您的项目中</li>
            <li>根据需要调整动画参数和样式</li>
            <li>使用 motion 组件创建自定义动画</li>
            <li>使用 AnimatePresence 管理组件的进入和退出动画</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}