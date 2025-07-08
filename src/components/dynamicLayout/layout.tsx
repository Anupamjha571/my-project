import router from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import { useUserData } from '@/context/UserDataContext';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { ALL_PRODUCTS, GET_CIBIL_SCORE } from '@/utils/APIConstant';
import { CookieNames, HomePageSectionNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import type { CtaType, SubType, TyType } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Accordion from '../accordion';
import CreditScoreBanner from '../credit-score/CreditScoreBanner';
import ActiveProduct from '../home-page/active-product-card/active-product';
import AvaliableProductcard from '../home-page/avaliable-product-card';
import Heading from '../home-page/heading';
import PendingProfiles from '../home-page/pending-profile';
import AnchorBusiness from './anchor-business';
import BannerRail from './banner-rail';
import Carousel from './carousel';
import DefaultRail from './default-rail';
import NotificationRail from './notification-rail';

export interface InnerLayoutData {
  t: string;
  st: string;
  tag: string;
  icon: string;
  ty: TyType;
  subTy: SubType;
  bgClr: string;
  cta: CtaType;
}

interface LayoutLoadingInterface {
  isLoading?: boolean;
  layoutData: LayoutDataInterface[];
}

export interface LayoutDataInterface {
  t: string;
  st: string;
  showCta: boolean;
  ct: string;
  bgClr: string;
  ty: TyType;
  dynamic: boolean;
  cts: InnerLayoutData[] | null;
}

export const getSliderSetting = (
  layout: LayoutDataInterface,
  isDesktopView: boolean
) => {
  const settings = {
    dots: !!isDesktopView,
    infinite: true,
    speed: 500,
    slidesToShow: isDesktopView ? 1 : 6,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: !!isDesktopView,
    autoplay: Array.isArray(layout?.cts) && layout?.cts?.length > 1,
    appendDots: (dots: any) => (
      <div
        style={{
          top: '87%',
          position: 'absolute',
        }}
      >
        <ul
          style={{ margin: '0px' }}
          className="flex items-center justify-center"
        >
          {dots}
        </ul>
      </div>
    ),
    customPaging: () => (
      <div className="size-1.5 rounded-full bg-white-0" id="banner-dot"></div>
    ),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  };
  return settings;
};

const DynamicLayout = ({ layoutData }: LayoutLoadingInterface) => {
  const [cibilData, setCibilData] = useState(null);
  useEffect(() => {
    if (typeof window !== undefined) {
      localStorage.removeItem('cibilData');
    }
  }, []);

  const userData: any = useUserData();

  let counter = 0;
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();
  const [allProducts, setAllProducts] = useState({});
  // cibil
  const fetchCibilData = async (pan) => {
    try {
      const res = await FetchApi(`${GET_CIBIL_SCORE}?pan=${pan}`, 'GET', {
        Authorization: `Bearer ${cookies?.token}`,
      });

      if (res?.payload?.score) {
        // router.push('/credit-score');
        setCibilData(res?.payload);
      } else if (res?.error) {
        toast.error(res?.payload?.error || 'Something went wrong!');
      }
    } catch (error) {
      toast.error(error);
    }
  };
  useEffect(() => {
    if (
      userData?.userData?.panNumber &&
      layoutData?.map((ele) => ele?.ty).includes('CIBIL_SUMMARY')
    ) {
      fetchCibilData(userData?.userData?.panNumber);
    }
  }, [userData, layoutData]);
  async function getAllProducts() {
    const url = attachParams(ALL_PRODUCTS, {
      accountId: cookies?.accountId || cookies?.userId || cookies?.profileId,
    });
    counter = 1;

    function getRes(apidata) {
      setAllProducts(apidata?.payload);
    }

    await sendGetProducts(url.href, 'GET', null, getRes);
  }

  useEffect(() => {
    if (counter !== 0 || !isDesktopView) return;
    getAllProducts();
  }, [counter, isDesktopView]);
  return (
    <div className="flex flex-col">
      {layoutData &&
        layoutData?.map((layout, ind) => {
          if (layout?.ty === 'BANNER') {
            const isSingleData = layout.cts?.length === 1;
            const settings = getSliderSetting(layout, isDesktopView);
            return (
              <div className="min-h-32 pb-6 pt-4" key={ind}>
                <Carousel
                  isSingleData={isSingleData}
                  isDesktopView={isDesktopView}
                >
                  <BannerRail
                    settings={settings}
                    content={layout.cts || []}
                    isSingleData={isSingleData}
                  />
                </Carousel>
              </div>
            );
          }
          if (layout?.ty === 'NOTIFICATION') {
            return <NotificationRail layout={layout} key={ind} />;
          }
          if (layout?.ty === 'DEFAULT_BG' || layout?.ty === 'DEFAULT') {
            return (
              <DefaultRail
                key={ind}
                layout={layout}
                isDefaultRail={layout?.ty === 'DEFAULT'}
              />
            );
          }
          if (layout?.ty === 'FAQ') {
            return (
              <Heading
                title={layout?.t}
                subTitle={layout?.st}
                key={ind}
                className="!pb-0"
              >
                <Accordion
                  data={
                    layout?.dynamic
                      ? HomePageSectionNames.Faq.data
                      : layout?.cts
                  }
                />
              </Heading>
            );
          }

          if (layout?.ty === 'CIBIL_SUMMARY') {
            return (
              <div
                className="mb-4 bg-gradient-to-br from-indigo-50 via-green-50 to-white-0 p-4"
                key={ind}
              >
                <CreditScoreBanner
                  heading="CREDIT SCORE"
                  subHeading={
                    Object.keys(cibilData || {}).length > 0
                      ? 'Your credit score is'
                      : 'Check your Credit Score on Kredmint - Fast & Simple!'
                  }
                  page={'home'}
                  button={!cibilData || Object.keys(cibilData)?.length === 0}
                  onBtnClick={() => {
                    if (Object.keys(cibilData || {}).length > 0) return;
                    router?.push('/cibil');
                  }}
                  cibilData={
                    Object.keys(cibilData || {}).length > 0 || cibilData?.score
                      ? cibilData
                      : undefined
                  }
                  imgTopMargin={'-mt-4'}
                />
              </div>
            );
          }

          if (layout?.ty === 'PENDING_PROFILES') {
            return <PendingProfiles key={ind} layout={layout} />;
          }

          if (layout?.ty === 'ANCHOR') {
            return <AnchorBusiness key={ind} layout={layout} />;
          }

          if (layout?.ty === 'AVAILABLE_PRODUCTS') {
            return (
              <AvaliableProductcard
                key={ind}
                layout={layout}
                allProducts={allProducts}
                loaderGetProducts={loaderGetProducts}
              />
            );
          }
          if (layout?.ty === 'ACTIVE_PRODUCTS') {
            return (
              <ActiveProduct
                key={ind}
                layout={layout}
                allProducts={allProducts}
                loaderGetProducts={loaderGetProducts}
              />
            );
          }
          return null;
        })}
    </div>
  );
};

export default DynamicLayout;
