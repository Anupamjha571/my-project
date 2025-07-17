import React from 'react';

import DashboardHeader from '@/components/dashboard/header-for-dashboard';
import { DashboardSidebar } from '@/components/dashboard/sidebar-for-dashboard';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => (
  <div className="flex overflow-y-hidden">
    <DashboardSidebar />
    <div className="basis-5/6">
      <DashboardHeader />
      <div className="overflow-y-auto p-8">{children}</div>
    </div>
  </div>
);

export default DashboardLayout;
