import { OrganizationHeroTest } from '@repo/blocks';
import NotificationLiquid from '@/registry/components/liquid-glass/notification';
import React from 'react';

function page() {
  return (
    <>
      {/* 显示 OrganizationHero 组件 */}
      <div className="mt-8">
        <OrganizationHeroTest />
      </div>
      
      {/* <MobileIcons/>
      <WeatherLiquid/>
      <SidebarMenu/> */}
      <NotificationLiquid/>
    </>
  );
}

export default page;