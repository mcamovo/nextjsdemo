'use client';

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';

// 1. 搜索框展开/收起动画
export function SearchExpandCollapse() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full"
        aria-label="搜索"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-5 w-5 text-gray-600 dark:text-gray-300" 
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
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ 
              width: 'auto', 
              opacity: 1,
              transition: { width: { duration: 0.3 }, opacity: { duration: 0.2, delay: 0.1 } }
            }}
            exit={{ 
              width: 0, 
              opacity: 0,
              transition: { opacity: { duration: 0.1 }, width: { duration: 0.3, delay: 0.1 } }
            }}
            className="absolute right-0 top-0"
          >
            <div className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg pl-4 pr-2 py-2 ml-2">
              <input
                type="text"
                placeholder="搜索..."
                className="bg-transparent border-none focus:outline-none text-gray-700 dark:text-gray-300 w-40"
                autoFocus
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="p-1 ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 2. 搜索结果面板过渡动画
export function SearchResultPanel({ 
  isOpen, 
  onClose,
  results
}: { 
  isOpen: boolean; 
  onClose: () => void;
  results: string[];
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ 
              type: "spring", 
              damping: 25,
              opacity: { duration: 0.2 }
            }}
            className="fixed top-16 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 md:w-96 bg-white dark:bg-gray-800 rounded-xl shadow-xl z-50 max-h-[70vh] overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-lg">搜索结果</h3>
            </div>
            <div className="overflow-y-auto max-h-[60vh]">
              {results.length > 0 ? (
                <ul>
                  {results.map((result, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                    >
                      {result}
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-12 w-12 mx-auto mb-3 text-gray-400" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  <p>未找到相关结果</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// 3. 搜索框聚焦动画
export function SearchFocusAnimation() {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState('');

  return (
    <motion.div 
      className="max-w-md mx-auto"
      animate={{ 
        scale: isFocused ? 1.02 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-30"
          animate={{
            opacity: isFocused ? 0.5 : 0.3,
            scale: isFocused ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        />
        <div className="relative flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg px-4 py-3">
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
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="搜索内容..."
            className="ml-3 bg-transparent border-none focus:outline-none w-full text-gray-700 dark:text-gray-300"
          />
          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileTap={{ scale: 0.9 }}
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
    </motion.div>
  );
}

// 4. 搜索标签页过渡动画
export function SearchTabsTransition() {
  const [activeTab, setActiveTab] = useState('all');
  const tabs = [
    { id: 'all', name: '全部' },
    { id: 'products', name: '产品' },
    { id: 'articles', name: '文章' },
    { id: 'users', name: '用户' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium relative ${
              activeTab === tab.id
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
            }`}
          >
            {tab.name}
            {activeTab === tab.id && (
              <motion.div
                layoutId="search-tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                initial={false}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="min-h-[200px]"
          >
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold mb-2">
                {tabs.find(t => t.id === activeTab)?.name} 搜索结果
              </h3>
              <p className="text-gray-500">
                显示 {activeTab} 类别的搜索结果
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// 5. 搜索历史记录动画
export function SearchHistoryAnimation() {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<string[]>([
    'React组件',
    'Next.js教程',
    'Framer Motion动画',
    'Tailwind CSS',
  ]);
  
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (query) {
      setShowHistory(true);
    } else {
      const timer = setTimeout(() => setShowHistory(false), 200);
      return () => clearTimeout(timer);
    }
  }, [query]);

  const addToHistory = (term: string) => {
    if (!history.includes(term)) {
      setHistory([term, ...history.slice(0, 9)]);
    }
  };

  return (
    <div className="max-w-md mx-auto relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowHistory(true)}
          placeholder="搜索..."
          className="w-full px-4 py-3 bg-white dark:bg-gray-800 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {query && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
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

      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl z-10 overflow-hidden"
          >
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-gray-900 dark:text-white">搜索历史</h4>
                <button 
                  onClick={() => setHistory([])}
                  className="text-sm text-blue-500 hover:text-blue-700"
                >
                  清除
                </button>
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {history.length > 0 ? (
                <ul>
                  {history.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <button
                        onClick={() => {
                          setQuery(item);
                          addToHistory(item);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center"
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-4 w-4 text-gray-400 mr-3" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                          />
                        </svg>
                        {item}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <p>暂无搜索历史</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 6. 搜索过滤器面板动画
export function SearchFilterPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    price: '',
    rating: '',
  });

  const categories = ['电子产品', '服装', '家居', '图书', '运动'];
  const prices = ['0-100', '100-500', '500-1000', '1000+'];
  const ratings = ['5星', '4星以上', '3星以上'];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">产品搜索</h2>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5 mr-2" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" 
            />
          </svg>
          筛选
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg mb-6 overflow-hidden"
          >
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-medium mb-3">分类</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.category === category}
                          onChange={() => setFilters({...filters, category})}
                          className="rounded text-blue-500 focus:ring-blue-500"
                        />
                        <span className="ml-2">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">价格范围</h3>
                  <div className="space-y-2">
                    {prices.map((price) => (
                      <label key={price} className="flex items-center">
                        <input
                          type="radio"
                          name="price"
                          checked={filters.price === price}
                          onChange={() => setFilters({...filters, price})}
                          className="rounded-full text-blue-500 focus:ring-blue-500"
                        />
                        <span className="ml-2">{price}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">评分</h3>
                  <div className="space-y-2">
                    {ratings.map((rating) => (
                      <label key={rating} className="flex items-center">
                        <input
                          type="radio"
                          name="rating"
                          checked={filters.rating === rating}
                          onChange={() => setFilters({...filters, rating})}
                          className="rounded-full text-blue-500 focus:ring-blue-500"
                        />
                        <span className="ml-2">{rating}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setFilters({ category: '', price: '', rating: '' });
                    setIsOpen(false);
                  }}
                  className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  重置
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  应用筛选
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center py-12 text-gray-500">
        <p>显示筛选后的产品结果</p>
      </div>
    </div>
  );
}