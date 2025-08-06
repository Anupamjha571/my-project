import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import Head from 'next/head';

import CopyRight from '@/components/copy-right';
import DynamicHomePage from '@/components/dynamicLayout';
import Header from '@/components/headerForDesktop';
import GoToApp from '@/components/home-page/go-to-app';
import Integration from '@/components/home-page/integration';
import SafeData from '@/components/home-page/safe-data';
import WhatsNew from '@/components/home-page/whats-new';
import Loader from '@/components/loader';
import { useUserData } from '@/context/UserDataContext';
import { useFetch } from '@/hooks/useFetch';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import DesktopTemplate from '@/templates/DesktopTemplate';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { HOME_PAGE_LAYOUT } from '@/utils/APIConstant';
import { CookieNames, META_TITLE } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const Home = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const { userData, loading }: any = useUserData();

  useEffect(() => {
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        proceedToDashboard: true,
      });
      if (cookies?.source === 'mobile_app') router.push('/loans');
    }
  }, [cookies?.source]);

  const fetchPageData = async () => {
    if (Array.isArray(userData)) return;
    const url = attachParams(HOME_PAGE_LAYOUT, {
      userType: userData?.userType === 'ANCHOR' ? userData?.userType : '',
    });
    const res = await FetchApi(url.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: isDesktopView ? 'WEB' : 'MWEB',
      dt: 'BROWSER',
      bn: isDesktopView ? '2' : '1',
    });
    return res;
  };

  const {
    data: pageData,
    isLoading: pageDataLoading,
    isFetching: isPageDataFetching,
  } = useFetch({
    name: ['getinvoicesTableData', String(isDesktopView), userData],
    fn: fetchPageData,
  });

  const isLoading = pageDataLoading || isPageDataFetching || loading;

  if (!isDesktopView) {
    return (
      <div>
        <Head>
          <title>{META_TITLE.HOME}</title>
        </Head>
        <GlobalTemplate
          meta={null}
          showHeader={true}
          disableTab={true}
          apiData={[]}
          className="!m-0 !bg-white-300 !p-0"
          headerBgColor="bg-blue-900"
          bodyClassName="!bg-white-300 flex flex-col"
          tColor="text-white-0"
          isShowTabHidden={true}
        >
          <DynamicHomePage
            isLoading={isLoading}
            pageData={pageData}
            className="h-full overflow-auto"
          />
        </GlobalTemplate>
      </div>
    );
  }

  return (
    <div>
      <Head>
        <title>{META_TITLE.HOME}</title>
      </Head>
      <div className={`relative ${isLoading ? 'h-screen' : ''} `}>
        {isLoading ? (
          <div className="absolute left-2/4 top-2/4">
            <Loader />
          </div>
        ) : (
          <div className={`bg-blue-c13 ${isLoading ? 'opacity-35' : ''}`}>
            <Header />

            <DesktopTemplate>
              <div className="mb-28 grid grid-cols-7">
                <div className="col-span-5 border-r border-solid border-blue-c14  px-6 xl:pr-10">
                  <DynamicHomePage
                    isLoading={isLoading}
                    pageData={pageData}
                    // className="h-full overflow-hidden"
                  />
                </div>
                <div className="col-span-2 px-6 xl:pl-10">
                  <WhatsNew />
                  <GoToApp />
                  <Integration />
                  <SafeData />
                </div>
              </div>
            </DesktopTemplate>
            <CopyRight />
          </div>
        )}
      </div>{' '}
    </div>
  );
};

export default Home;

// export async function getServerSideProps(context: GetServerSidePropsContext) {
//   const cookies = parseCookies(context.req);
//   const currentPath = context.resolvedUrl;

//   const isLoggedIn = !!cookies?.token;
// const destination = cookies?.token
//   ? `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
//       cookies?.token || ''
//     }&userId=${cookies?.userId || ''}&version=${
//       cookies?.version || ''
//     }&refreshToken=${cookies?.refreshToken || ''}`
//   : '/login';

//   if (!isLoggedIn && currentPath !== '/login') {
//     return {
//       redirect: {
//         destination: '/login',
//         permanent: false,
//       },
//     };
//   }

//   if (isLoggedIn && currentPath === '/login') {
//     return {
//       redirect: {
//         destination: '/',
//         permanent: false,
//       },
//     };
//   }

//   return {
//     props: {},
//   };
// }

// export async function getServerSideProps(context: GetServerSidePropsContext) {
//   const cookies = parseCookies(context.req);

//   const destination = cookies?.token
//     ? `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
//         cookies?.token || ''
//       }&userId=${cookies?.userId || ''}&version=${cookies?.version || ''}`
//     : '/login';

//   return {
//     redirect: {
//       destination,
//       permanent: false,
//     },
//   };
// }
