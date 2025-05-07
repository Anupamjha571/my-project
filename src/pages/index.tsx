import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Accordion from '@/components/accordion';
import DynamicHomePage from '@/components/dynamicLayout';
import Header from '@/components/headerForDesktop';
import ActiveProductCard from '@/components/home-page/active-product-card';
import AvaliableProductcard from '@/components/home-page/avaliable-product-card';
import Heading from '@/components/home-page/heading';
import Loader from '@/components/loader';
import { useFetch } from '@/hooks/useFetch';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import BannerSvg from '@/public/home-hero.svg';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { ALL_PRODUCTS, HOME_PAGE_LAYOUT } from '@/utils/APIConstant';
import { CookieNames, HomePageSectionNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import type {
  ActiveProductTypes,
  AvaliableProductTypes,
  ProductTypes,
} from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const Home = () => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();
  const [productsData, setProductsData] = useState({});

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

  const getProductRes = (productData: ProductTypes) => {
    setProductsData(productData?.payload || {});
  };

  useEffect(() => {
    const rs = pageData?.payload?.rs;
    if (!Array.isArray(rs)) return;

    const hasProducts = rs.some((ele) => ele?.t?.toLowerCase() === 'products');
    if (!hasProducts) return;

    const url = attachParams(ALL_PRODUCTS, {
      accountId: cookies?.userId,
    });

    sendGetProducts(url.href, 'GET', null, getProductRes);
  }, [pageData?.payload?.rs]);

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
    <div className="relative h-screen">
      {isLoading ? (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      ) : (
        <div className={isLoading ? 'opacity-35' : ''}>
          <Header />

          <div className="bg-white-300 px-6">
            {/* Hero Banner */}
            <div className="h-80 w-full py-8">
              <Image alt="Banner" src={BannerSvg} className="size-full" />
            </div>

            {/* Active Product Section */}
            <Heading
              title={HomePageSectionNames.ActiveProduct.title}
              subTitle={HomePageSectionNames.ActiveProduct.subTitle}
            >
              <div className="grid grid-cols-3 gap-5">
                {productsData?.activeProducts?.map(
                  (ele: ActiveProductTypes, i: number) => (
                    <ActiveProductCard
                      key={i}
                      data={ele}
                      loading={!!loaderGetProducts}
                    />
                  )
                )}
              </div>
            </Heading>

            {/* Available Product Section */}
            <Heading
              title={HomePageSectionNames.AvaliableProduct.title}
              subTitle={HomePageSectionNames.AvaliableProduct.subTitle}
            >
              <div className="grid grid-cols-4 gap-5">
                {productsData?.availableProducts?.map(
                  (ele: AvaliableProductTypes, i: number) => (
                    <AvaliableProductcard
                      key={i}
                      data={ele}
                      loading={!!loaderGetProducts}
                    />
                  )
                )}
              </div>
            </Heading>

            {/* FAQ Section */}
            <Heading
              title={HomePageSectionNames.Faq.title}
              subTitle={HomePageSectionNames.Faq.subTitle}
            >
              <Accordion data={HomePageSectionNames.Faq.data} />
            </Heading>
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
