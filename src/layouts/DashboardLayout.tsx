import React from 'react';

import DashboardHeader from '@/components/dashboard/header-for-dashboard';
import { DashboardSidebar } from '@/components/dashboard/sidebar-for-dashboard';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => (
  <div className="flex h-screen overflow-hidden">
    <div className="basis-1/4 xl:basis-1/6">
      <DashboardSidebar />
    </div>

    <div className="flex size-full grow flex-col overflow-x-auto">
      <DashboardHeader />

      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </div>
  </div>
);

export default DashboardLayout;
