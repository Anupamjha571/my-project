import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import useNewHttp from '@/hooks/useNewHttp';
import { PAGE_CONSTANTS, WORKFLOW_NAMES } from '@/utils/APIConstant';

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
  const pathname = usePathname();
  const [sidebarData, setSidebarData] = useState<any[]>([]);
  const [_, loading, sendGetReq] = useNewHttp();
  const [errorPageData, pageDataLoading, setPageDataGetReq] = useNewHttp();
  const [pageData, setPageData] = useState<any[]>([]);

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

    if (workflowId && sidebarData?.length === 0) {
      fetchSidebarData();
    }
  }, [workflowId, sidebarData.length]);

  const pageId = useMemo(
    () =>
      sidebarData?.pageInfoDtoList?.find((ele) => ele.route === pathname)
        ?.pageId || '',

    [sidebarData, pathname]
  );

  async function getPageDataRes(data: any) {
    console.log(data);
  }

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        await setPageDataGetReq?.(
          `${PAGE_CONSTANTS}${pageId}`,
          'GET',
          null,
          getPageDataRes
        );
      } catch (error) {
        console.error('Error fetching sidebar data:', error);
      }
    };

    if (pageId && pageData?.length === 0) {
      fetchPageData();
    }
  }, [pageId, pageData.length]);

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
