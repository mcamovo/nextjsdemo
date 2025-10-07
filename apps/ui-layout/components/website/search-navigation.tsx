'use client';

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

// 1. 首页搜索框 - 点击后跳转到搜索页面
export function HomeSearchBox() {
  const router = useRouter();
  
  const handleSearchClick = () => {
    router.push('/example/search-navigation/search');
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">首页</h1>
        <p className="text-gray-600 dark:text-gray-400">点击下面的搜索框跳转到搜索页面</p>
      </div>
      
      <motion.div 
        className="relative"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div 
          onClick={handleSearchClick}
          className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg px-6 py-4 cursor-pointer"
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
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <motion.div
            key={item}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow"
            whileHover={{ y: -5 }}
          >
            <div className="bg-gray-200 dark:bg-gray-700 border-2 border-dashed rounded-xl w-16 h-16" />
            <h3 className="font-semibold mt-4">示例内容 {item}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
              这是一些示例内容，点击上面的搜索框跳转到搜索页面
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// 2. 搜索页面 - 带有动画过渡和自动聚焦
export function SearchPage({ initialQuery = '' }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // 页面加载后自动聚焦搜索框
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInputRef.current) {
        searchInputRef.current.focus();
        // 选择所有文本以便用户可以轻松替换
        if (initialQuery) {
          searchInputRef.current.select();
        }
      }
    }, 300); // 短暂延迟确保动画完成后聚焦

    return () => clearTimeout(timer);
  }, [initialQuery]);

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 搜索页面头部 */}
      <motion.div 
        className="bg-white dark:bg-gray-800 shadow-sm"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleBack}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 mr-2"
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
            
            <div className="flex-1 relative">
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
                  ref={searchInputRef}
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
          </div>
        </div>
      </motion.div>

      {/* 搜索结果区域 */}
      <motion.div
        className="max-w-2xl mx-auto px-4 py-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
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
              transition={{ delay: 0.3 }}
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
      </motion.div>
    </div>
  );
}

// 3. 带过渡动画的搜索页面容器
export function AnimatedSearchPage({ initialQuery = '' }: { initialQuery?: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <SearchPage initialQuery={initialQuery} />
      </motion.div>
    </AnimatePresence>
  );
}

// 4. 搜索框组件（带页面跳转功能）
export function NavigatingSearchBox({ 
  placeholder = "搜索...",
  redirectTo = "/example/search-navigation/search"
}: { 
  placeholder?: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchFocus = () => {
    setIsFocused(true);
    router.push(redirectTo);
  };

  return (
    <div className="max-w-md mx-auto">
      <motion.div
        className="relative"
        animate={{ 
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div 
          className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg px-6 py-4 cursor-text"
          onClick={handleSearchFocus}
        >
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            animate={{
              scale: isFocused ? 1.1 : 1,
            }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </motion.svg>
          <span className="ml-3 text-gray-500">{placeholder}</span>
        </div>
      </motion.div>
    </div>
  );
}