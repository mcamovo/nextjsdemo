'use client';

import React, { useState } from 'react';
import { SearchPageWithTransition } from '@/components/website/bottom-search-transition';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';

export default function BottomSearchTransitionSearch() {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();

  const handleSearch = (query: string) => {
    // 处理搜索逻辑
    console.log('搜索关键词:', query);
  };

  const handleClose = () => {
    setIsOpen(false);
    // 延迟导航以允许退出动画完成
    setTimeout(() => {
      router.back();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <SearchPageWithTransition 
          isOpen={isOpen} 
          onClose={handleClose} 
          onSearch={handleSearch} 
        />
      </motion.div>
    </div>
  );
}