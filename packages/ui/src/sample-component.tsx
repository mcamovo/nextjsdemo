"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";

interface SampleComponentProps {
  title: string;
  description: string;
  children?: ReactNode;
  onClick?: () => void;
}

export const SampleComponent = ({ 
  title, 
  description, 
  children,
  onClick 
}: SampleComponentProps) => {
  return (
    <motion.div
      className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 border border-blue-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        {description}
      </p>
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </motion.div>
  );
};