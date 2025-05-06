import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Accordion from '@/components/accordion';
import Header from '@/components/headerForDesktop';
import ActiveProductCard from '@/components/home-page/active-product-card';
import AvaliableProductcard from '@/components/home-page/avaliable-product-card';
import Heading from '@/components/home-page/heading';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import BannerSvg from '@/public/home-hero.svg';
import { ALL_PRODUCTS } from '@/utils/APIConstant';
import { CookieNames, HomePageSectionNames } from '@/utils/constants';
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

  useEffect(() => {}, [errorGetProducts]);

  async function getProductRes(productData: ProductTypes) {
    setProductsData(productData?.payload);
  }

  useEffect(() => {
    const url = attachParams(ALL_PRODUCTS, {
      accountId: cookies?.userId,
    });
    sendGetProducts?.(url.href, 'GET', null, getProductRes);
  }, []);

  return (
    <>
      {isDesktopView ? (
        <>
          <Header />

          <div className="bg-white-300 px-6">
            <div className="h-80 w-full py-8">
              <Image alt={'BannerSvg'} src={BannerSvg} className="size-full" />
            </div>

            {/* Active Product Section */}
            <Heading
              title={HomePageSectionNames.ActiveProduct.title}
              subTitle={HomePageSectionNames.ActiveProduct.subTitle}
            >
              <div className="grid grid-cols-3 gap-5">
                {loaderGetProducts
                  ? Array(4)
                      .fill(0)
                      ?.map((ele: ActiveProductTypes, i: number) => (
                        <ActiveProductCard
                          key={i}
                          data={ele}
                          loading={Boolean(loaderGetProducts)}
                        />
                      ))
                  : productsData?.activeProducts?.map(
                      (ele: ActiveProductTypes, i: number) => (
                        <ActiveProductCard
                          key={i}
                          data={ele}
                          loading={Boolean(loaderGetProducts)}
                        />
                      )
                    )}
              </div>
            </Heading>

            {/* Avaliable Product Section */}
            <Heading
              title={HomePageSectionNames.AvaliableProduct.title}
              subTitle={HomePageSectionNames.AvaliableProduct.subTitle}
            >
              <div className="grid grid-cols-4 gap-5">
                {loaderGetProducts
                  ? Array(4)
                      .fill(0)
                      ?.map((ele: AvaliableProductTypes, i: number) => (
                        <AvaliableProductcard
                          key={i}
                          data={ele}
                          loading={Boolean(loaderGetProducts)}
                        />
                      ))
                  : productsData?.availableProducts?.map(
                      (ele: AvaliableProductTypes, i: number) => (
                        <AvaliableProductcard
                          key={i}
                          data={ele}
                          loading={Boolean(loaderGetProducts)}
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
        </>
      ) : (
        ''
      )}
    </>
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
