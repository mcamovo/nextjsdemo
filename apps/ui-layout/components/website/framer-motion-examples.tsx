'use client';

import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';

// 1. 基础页面过渡组件
interface PageTransitionProps {
  children: React.ReactNode;
  pathname: string;
}

export function PageTransition({ children, pathname }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 2. 多种过渡效果选项
export function MultiTransitionPage({ children, pathname, variant = 'fade' }: { 
  children: React.ReactNode; 
  pathname: string;
  variant?: 'fade' | 'slide' | 'scale' | 'flip';
}) {
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { opacity: 0, x: 100 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -100 }
    },
    scale: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 1.1 }
    },
    flip: {
      initial: { opacity: 0, rotateY: 90 },
      animate: { opacity: 1, rotateY: 0 },
      exit: { opacity: 0, rotateY: -90 }
    }
  };

  const selectedVariant = variants[variant];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={selectedVariant.initial}
        animate={selectedVariant.animate}
        exit={selectedVariant.exit}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 3. 卡片悬停动画
export function CardHoverEffect() {
  return (
    <motion.div
      whileHover={{ 
        y: -10,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 cursor-pointer max-w-sm"
    >
      <h3 className="text-xl font-bold mb-2">悬停卡片</h3>
      <p className="text-gray-600 dark:text-gray-300">
        将鼠标悬停在此卡片上查看动画效果
      </p>
    </motion.div>
  );
}

// 4. 拖拽动画
export function DraggableBox() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      whileDrag={{ scale: 1.1 }}
      whileHover={{ scale: 1.05 }}
      className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold cursor-grab active:cursor-grabbing"
    >
      拖拽我
    </motion.div>
  );
}

// 5. 列表项动画
export function AnimatedList() {
  const items = ['项目 1', '项目 2', '项目 3', '项目 4', '项目 5'];
  
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={{ x: 10 }}
          className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow"
        >
          {item}
        </motion.li>
      ))}
    </ul>
  );
}

// 6. 模态框动画
export function AnimatedModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        打开模态框
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 p-6 rounded-xl z-50 w-96 max-w-[90vw]"
            >
              <h3 className="text-xl font-bold mb-4">模态框标题</h3>
              <p className="mb-4">这是一个带动画效果的模态框</p>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                关闭
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// 7. 加载动画
export function LoadingSpinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full"
    />
  );
}

// 8. 文字动画
export function TextReveal() {
  const text = "Framer Motion 动画文字";
  
  return (
    <div className="overflow-hidden">
      <motion.p
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-3xl font-bold"
      >
        {text}
      </motion.p>
    </div>
  );
}

// 9. 路径绘制动画
export function AnimatedPath() {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
      <motion.path
        d="M 20 20 Q 50 50 80 20 T 140 20"
        fill="transparent"
        stroke="#3b82f6"
        strokeWidth="5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
    </svg>
  );
}

// 10. 视差滚动效果
export function ParallaxCard() {
  return (
    <div className="relative h-96 overflow-hidden rounded-xl bg-gradient-to-br from-blue-400 to-purple-500">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        whileInView={{ y: 0 }}
        initial={{ y: 50 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-4xl font-bold text-white">视差效果</h3>
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-10 w-20 h-20 bg-white/30 rounded-full"
        whileInView={{ y: 0 }}
        initial={{ y: 100 }}
        transition={{ duration: 0.7 }}
      />
      <motion.div
        className="absolute top-10 right-10 w-16 h-16 bg-white/30 rounded-full"
        whileInView={{ y: 0 }}
        initial={{ y: -100 }}
        transition={{ duration: 0.9 }}
      />
    </div>
  );
}