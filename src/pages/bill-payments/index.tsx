import React from 'react';
import { useCookies } from 'react-cookie';

import DynamicHomePage from '@/components/dynamicLayout';
import { useFetch } from '@/hooks/useFetch';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { HOME_PAGE_LAYOUT } from '@/utils/APIConstant';
import FetchApi from '@/utils/FetchApi';
import { getWindowDimensions } from '@/utils/helper';

const Index = () => {
  const [cookies] = useCookies(['token', 'id', 'onboarding']);
  const fetchPageData = async (isMobileView: boolean) => {
    if (!isMobileView) return;
    const res = await FetchApi(HOME_PAGE_LAYOUT, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: 'WEB',
      dt: 'BROWSER',
      bn: '1',
    });
    return res;
  };
  const newDimensions = getWindowDimensions();

  const {
    data: pageData,
    isLoading: pageDataLoading,
    isFetching: isPageDataFetching,
    isError: isErrorpageData,
  } = useFetch({
    name: ['getinvoicesTableData', newDimensions?.width < 768],
    fn: () => fetchPageData(newDimensions?.width < 768),
  });
  return (
    <GlobalTemplate
      meta={null}
      showHeader={true}
      disableTab={true}
      apiData={[]}
      className={'!m-0 !bg-white-300 !p-0 '}
      headerBgColor={'bg-blue-900'}
      bodyClassName={'!bg-white-300 flex flex-col'}
      tColor="text-white-0"
      isShowTabHidden={true}
    >
      <DynamicHomePage
        isLoading={pageDataLoading || isPageDataFetching}
        pageData={pageData}
        className="h-full overflow-auto"
      />
    </GlobalTemplate>
  );
};

export default Index;
