import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import DynamicHomePage from '@/components/dynamicLayout';
import Header from '@/components/headerForDesktop';
import Loader from '@/components/loader';
import { useFetch } from '@/hooks/useFetch';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import DownloadImg from '@/public/download-icon.svg';
import IndiaSvg from '@/public/india.svg';
import SafeDataImg from '@/public/safe-data.svg';
import WhatsNewImg from '@/public/what-new.svg';
import WhatsNewSvg from '@/public/whats-new.svg';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { HOME_PAGE_LAYOUT } from '@/utils/APIConstant';
import {
  CookieNames,
  LoginScreenText,
  WhatsNewConstants,
} from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { callFlutterHandlers } from '@/utils/helper';

interface CardLayoutProps {
  heading: string;
  children: React.ReactNode;
  img: string | undefined;
}

const CardLayout: React.FC<CardLayoutProps> = ({ heading, children, img }) => (
  <div
    className="rounded-[11px] bg-white-0"
    style={{ boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)' }}
  >
    <div className="flex items-center gap-4 bg-blue-c11 p-4">
      {/* <Image src={SideLineCard} alt="SideLineCard" /> */}
      <Image src={img} alt="img" className="size-7" width={29} height={29} />
      <h1 className="text-[15px] font-medium text-blue-c7">{heading}</h1>
    </div>
    <div className="p-5 pt-4">{children}</div>
  </div>
);

const Home = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);

  useEffect(() => {
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        proceedToDashboard: true,
      });
      if (cookies?.source === 'mobile_app') router.push('/loans');
    }
  }, [cookies?.source]);

  const fetchPageData = async () => {
    return FetchApi(HOME_PAGE_LAYOUT, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      os: isDesktopView ? 'WEB' : 'MWEB',
      dt: 'BROWSER',
      bn: isDesktopView ? '2' : '1',
    });
  };

  const {
    data: pageData,
    isLoading: pageDataLoading,
    isFetching: isPageDataFetching,
  } = useFetch({
    name: ['getinvoicesTableData', String(isDesktopView)],
    fn: fetchPageData,
  });

  const isLoading = pageDataLoading || isPageDataFetching;

  if (!isDesktopView) {
    return (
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
    );
  }

  return (
    <div className={`relative ${isLoading ? 'h-screen' : ''} `}>
      {isLoading ? (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      ) : (
        <div className={isLoading ? 'opacity-35' : ''}>
          <Header />

          <div className="mb-28 grid grid-cols-7 bg-blue-c13">
            <div className="col-span-5 border-r border-solid border-gray-c10 px-6">
              <DynamicHomePage
                isLoading={isLoading}
                pageData={pageData}
                className="h-full overflow-hidden"
              />
            </div>
            <div className="col-span-2 px-6">
              <div className="pb-6 pt-4">
                <CardLayout heading="What’s new on Kredmint?" img={WhatsNewSvg}>
                  <div className="flex flex-col gap-6">
                    {WhatsNewConstants?.map((ele, i) => (
                      <div className="flex items-center gap-5" key={i}>
                        <Image
                          src={WhatsNewImg}
                          alt="WhatsNewImg"
                          className="size-[9px]"
                        />
                        <label className="text-xs font-medium text-blue-c7">
                          {ele}
                        </label>
                      </div>
                    ))}
                  </div>
                </CardLayout>
              </div>
              <div className="my-9">
                <CardLayout heading="API Integration" img={DownloadImg}>
                  <div className="flex flex-col items-start">
                    <label className="mb-7 mt-5 text-xs font-medium text-blue-c7 opacity-80">
                      Access SDK plugins and APIs to kickstart your integration.
                    </label>

                    <a
                      className="rounded-[11px] border border-solid border-blue-c8 px-3 py-2 text-xs font-medium text-blue-c8"
                      href="https://docs.kredmint.in/#product-flow"
                      target="_blank"
                    >
                      View document
                    </a>
                  </div>
                </CardLayout>
              </div>
              <CardLayout
                heading="Your data is 100% safe and secure"
                img={SafeDataImg}
              >
                <div className="mt-3 flex gap-5">
                  {LoginScreenText?.secureConstants?.map((ele, i) => (
                    <div className="flex flex-1 flex-col items-center" key={i}>
                      <div className="mb-3 flex size-9 items-center justify-center rounded-[50px] bg-blue-c9">
                        <Image
                          src={ele?.logo}
                          alt={`${ele?.logo}`}
                          className=""
                        />
                      </div>
                      <h3 className="text-center text-xxs font-thin text-[#767676]">
                        {ele?.title}
                      </h3>
                      <h3 className="text-center text-xs font-thin text-blue-c7">
                        {ele?.subTitle}
                      </h3>
                    </div>
                  ))}
                </div>
              </CardLayout>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 pb-4 text-xs font-normal text-blue-c7">
            <div className="flex items-center gap-2">
              <div className="flex size-[18px] items-center justify-center rounded-[50px] border border-solid border-blue-c7">
                c
              </div>
              <label className="">
                2025 Kredmint Technologies Private Limited. All rights reserved.
              </label>
            </div>
            <div className="flex items-center gap-2">
              <h6>Made in India</h6>
              <Image src={IndiaSvg} alt="IndiaSvg" />
            </div>
          </div>
        </div>
      )}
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
