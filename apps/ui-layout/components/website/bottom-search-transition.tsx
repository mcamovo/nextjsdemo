'use client';

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

// 1. 底部搜索框组件
export function BottomSearchBar({ onSearchClick }: { onSearchClick: () => void }) {
  return (
    <motion.div
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md z-10"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
    >
      <div 
        className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg px-6 py-4 cursor-pointer"
        onClick={onSearchClick}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-5 w-5 text-gray-400" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
          />
        </svg>
        <span className="ml-3 text-gray-500">搜索...</span>
      </div>
    </motion.div>
  );
}

// 2. 搜索页面组件，搜索框从底部动画移动到顶部，并从小尺寸过渡到正常尺寸
export function SearchPageWithTransition({ 
  isOpen, 
  onClose,
  onSearch
}: { 
  isOpen: boolean; 
  onClose: () => void;
  onSearch: (query: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // 当搜索框打开时聚焦输入框
  useEffect(() => {
    if (isOpen && inputRef.current) {
      // 延迟聚焦以确保动画完成
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-white dark:bg-gray-900 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* 顶部搜索栏 */}
          <motion.div
            className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-sm z-10"
            initial={{ 
              y: "100vh",
              scale: 0.8,     // 初始缩小到80%
              opacity: 0
            }}
            animate={{ 
              y: 0,
              scale: 1,       // 动画到正常尺寸
              opacity: 1
            }}
            exit={{ 
              y: "100vh",
              scale: 0.8,     // 退出时缩小
              opacity: 0
            }}
            transition={{ 
              type: "spring", 
              damping: 25,
              stiffness: 300,
              delay: 0.1
            }}
          >
            <div className="max-w-2xl mx-auto px-4 py-4">
              <div className="flex items-center">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleBack}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 mr-2"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-6 w-6 text-gray-600 dark:text-gray-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M10 19l-7-7m0 0l7-7m-7 7h18" 
                    />
                  </svg>
                </motion.button>
                
                <form onSubmit={handleSubmit} className="flex-1">
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-20"
                      animate={{ 
                        opacity: [0.2, 0.3, 0.2],
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    />
                    <div className="relative flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg px-4 py-3">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-5 w-5 text-gray-400" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                        />
                      </svg>
                      <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="输入搜索关键词..."
                        className="ml-3 bg-transparent border-none focus:outline-none w-full text-gray-700 dark:text-gray-300"
                      />
                      {query && (
                        <motion.button
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          whileTap={{ scale: 0.8 }}
                          type="button"
                          onClick={() => setQuery('')}
                          className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        >
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-5 w-5" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={2} 
                              d="M6 18L18 6M6 6l12 12" 
                            />
                          </svg>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>

          {/* 搜索结果区域 */}
          <motion.div
            className="pt-20 pb-6 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <div className="max-w-2xl mx-auto">
              {query ? (
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                    "{query}" 的搜索结果
                  </h2>
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <motion.div
                        key={item}
                        className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * item }}
                        whileHover={{ y: -3 }}
                      >
                        <h3 className="font-semibold text-lg mb-2">搜索结果 {item}</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          这是与 "{query}" 相关的搜索结果示例。内容会根据您的搜索关键词进行匹配。
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-12 w-12 text-blue-500" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      输入关键词开始搜索
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                      在上方搜索框中输入您要搜索的内容，系统将自动为您显示相关结果。
                    </p>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 3. 首页组件，包含底部搜索框
export function HomePageWithBottomSearch() {
  const router = useRouter();
  
  const handleSearchClick = () => {
    router.push('/example/bottom-search-transition/search');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.h1 
          className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          首页
        </motion.h1>
        
        <div className="space-y-6">
          {[1, 2, 3, 4, 5].map((item) => (
            <motion.div
              key={item}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * item }}
            >
              <h2 className="text-xl font-semibold mb-2">内容卡片 {item}</h2>
              <p className="text-gray-600 dark:text-gray-400">
                这是首页的内容卡片。点击底部的搜索框可以跳转到搜索页面，搜索框会从底部动画移动到顶部。
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      <BottomSearchBar onSearchClick={handleSearchClick} />
    </div>
  );
}