'use client';

import { SampleComponent } from '@repo/ui';
import { Button } from '@repo/ui';
import { useState } from 'react';

export default function SampleComponentPage() {
  const [clickCount, setClickCount] = useState(0);

  const handleCardClick = () => {
    setClickCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Sample Component 示例
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SampleComponent
            title="基础示例"
            description="这是一个基础的 SampleComponent 使用示例，展示了标题和描述的显示。"
          />
          
          <SampleComponent
            title="带子组件的示例"
            description="这个组件包含了子组件，展示了如何传递 children。"
          >
            <Button appName="UI Layouts" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
              按钮子组件
            </Button>
          </SampleComponent>
          
          <SampleComponent
            title="带交互功能的示例"
            description={`这个组件可以点击，已被点击 ${clickCount} 次。`}
            onClick={handleCardClick}
          />
          
          <SampleComponent
            title="完整的示例"
            description="这个组件展示了所有功能的组合使用。"
            onClick={handleCardClick}
          >
            <div className="flex gap-2">
              <Button appName="UI Layouts" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                主要操作
              </Button>
              <Button appName="UI Layouts" className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg">
                次要操作
              </Button>
            </div>
          </SampleComponent>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            总点击次数: {clickCount}
          </p>
        </div>
      </div>
    </div>
  );
}