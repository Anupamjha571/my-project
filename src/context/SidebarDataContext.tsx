import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

import useNewHttp from '@/hooks/useNewHttp';
import { WORKFLOW_NAMES } from '@/utils/APIConstant';

interface SidebarDataContextType {
  sidebarData: any[];
  loading: boolean;
}

const SidebarDataContext = createContext<SidebarDataContextType | undefined>(
  undefined
);

interface SidebarDataProviderProps {
  children: ReactNode;
  workflowId: string;
}

export const SidebarDataProvider: React.FC<SidebarDataProviderProps> = ({
  children,
  workflowId,
}) => {
  const [sidebarData, setSidebarData] = useState<any[]>([]);
  const [errorGetReq, loading, sendGetReq] = useNewHttp();

  async function getRes(data: any) {
    setSidebarData(data);
  }

  useEffect(() => {
    const fetchSidebarData = async () => {
      try {
        await sendGetReq?.(
          `${WORKFLOW_NAMES}${workflowId}`,
          'GET',
          null,
          getRes
        );
      } catch (error) {
        console.error('Error fetching sidebar data:', error);
      }
    };

    if (workflowId && sidebarData.length === 0) {
      fetchSidebarData();
    }
  }, [workflowId, sidebarData.length]);

  return (
    <SidebarDataContext.Provider value={{ sidebarData, loading }}>
      {children}
    </SidebarDataContext.Provider>
  );
};

export const useSidebarData = (): SidebarDataContextType => {
  const context = useContext(SidebarDataContext);
  if (!context) {
    throw new Error('useSidebarData must be used within a SidebarDataProvider');
  }
  return context;
};
