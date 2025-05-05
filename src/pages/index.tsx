import Image from 'next/image';
import React from 'react';

import Accordion from '@/components/accordion';
import Header from '@/components/headerForDesktop';
import ActiveProductCard from '@/components/home-page/active-product-card';
import AvaliableProductcard from '@/components/home-page/avaliable-product-card';
import Heading from '@/components/home-page/heading';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import BannerSvg from '@/public/home-hero.svg';
import { HomePageSectionNames } from '@/utils/constants';

const Home = () => {
  const { isDesktopView } = useWindowDimensions();
  return (
    <>
      {isDesktopView ? (
        ''
      ) : (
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
              <div className="flex flex-wrap gap-5">
                {[1, 2, 4]?.map((_, i) => (
                  <ActiveProductCard key={i} />
                ))}
              </div>
            </Heading>

            {/* Avaliable Product Section */}
            <Heading
              title={HomePageSectionNames.AvaliableProduct.title}
              subTitle={HomePageSectionNames.AvaliableProduct.subTitle}
            >
              <div className="grid grid-cols-4 gap-5">
                {[1, 2, 3, 4]?.map((_, i) => (
                  <AvaliableProductcard key={i} />
                ))}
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
      )}
    </>
  );
};

export default Home;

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
