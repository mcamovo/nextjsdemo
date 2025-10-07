'use client';

import { motion, AnimatePresence } from 'motion/react';
import React from 'react';

// 1. 滑动过渡（从右到左）
export function SlideTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 1, x: '100%' }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 1, x: '-100%' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 2. 淡入淡出过渡
export function FadeTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 3. 缩放过渡
export function ScaleTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 4. 翻转过渡
export function FlipTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, rotateY: 90 }}
        animate={{ opacity: 1, rotateY: 0 }}
        exit={{ opacity: 0, rotateY: -90 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 5. 向上滑动过渡
export function SlideUpTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '-100%' }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 6. 向下滑动过渡
export function SlideDownTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: '-100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 7. 弹跳过渡
export function BounceTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          transition: { type: 'spring', stiffness: 300, damping: 20 }
        }}
        exit={{ 
          opacity: 0, 
          scale: 1.2,
          transition: { duration: 0.2 }
        }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 8. 卡片堆叠过渡
export function CardStackTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 50, zIndex: 10 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.3 }
        }}
        exit={{ 
          opacity: 0, 
          y: -50,
          zIndex: 0,
          transition: { duration: 0.3 }
        }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 9. 旋转过渡
export function RotateTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, rotate: 15 }}
        animate={{ opacity: 1, rotate: 0 }}
        exit={{ opacity: 0, rotate: -15 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// 10. 传送门过渡
export function PortalTransition({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          transition: { duration: 0.3, ease: 'easeOut' }
        }}
        exit={{ 
          opacity: 0, 
          scale: 0,
          transition: { duration: 0.25 }
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// 移动端过渡效果选择器组件
export function TransitionSelector({ 
  currentTransition, 
  onSelect 
}: { 
  currentTransition: string; 
  onSelect: (transition: string) => void;
}) {
  const transitions = [
    { id: 'slide', name: '滑动' },
    { id: 'fade', name: '淡入淡出' },
    { id: 'scale', name: '缩放' },
    { id: 'flip', name: '翻转' },
    { id: 'slide-up', name: '向上滑动' },
    { id: 'slide-down', name: '向下滑动' },
    { id: 'bounce', name: '弹跳' },
    { id: 'card-stack', name: '卡片堆叠' },
    { id: 'rotate', name: '旋转' },
    { id: 'portal', name: '传送门' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg">
      <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">选择过渡效果</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {transitions.map((transition) => (
          <button
            key={transition.id}
            onClick={() => onSelect(transition.id)}
            className={`py-2 px-3 text-sm rounded-md transition-colors ${
              currentTransition === transition.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {transition.name}
          </button>
        ))}
      </div>
    </div>
  );
}