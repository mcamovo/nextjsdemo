import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MobileIcons from '@/registry/components/liquid-glass/mobile-icons-liquid';
import NotificationLiquid from '@/registry/components/liquid-glass/notification';
import SidebarMenu from '@/registry/components/liquid-glass/sidebar-menu';
import WeatherLiquid from '@/registry/components/liquid-glass/weather-liquid';
import React from 'react';

export default function ExamplePage() {
  const examples = [
    {
      title: 'StreamLine Hero',
      description: '展示一个完整的StreamLineHero组件页面示例',
      href: '/example/streamline-hero',
    },
    {
      title: 'Organization Hero',
      description: '展示一个完整的OrganizationHero组件页面示例',
      href: '/example/organization-hero',
    },
    {
      title: 'Sample Component',
      description: '展示如何创建和使用一个基础UI组件',
      href: '/example/sample-component',
    },
    {
      title: 'Hooks 使用示例',
      description: '展示如何在项目中使用自定义Hooks',
      href: '/example/hooks',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          UI Layouts 示例页面
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          探索各种UI组件和页面布局示例
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example, index) => (
            <Link 
              key={index}
              href={example.href}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group border border-gray-200 dark:border-gray-700"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {example.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    {example.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
