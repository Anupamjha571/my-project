import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { ALL_PRODUCTS } from '@/utils/APIConstant';
import { CookieNames, HomePageSectionNames } from '@/utils/constants';
import type { CtaType, SubType, TyType } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

import Accordion from '../accordion';
import ActiveProduct from '../home-page/active-product-card/active-product';
import AvaliableProductcard from '../home-page/avaliable-product-card';
import Heading from '../home-page/heading';
import Carousel from './carousel';
import DefaultRail from './default-rail';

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
const DynamicLayout = ({ layoutData }: LayoutLoadingInterface) => {
  let counter = 0;
  const { isDesktopView } = useWindowDimensions();
  const [cookies] = useCookies(CookieNames);
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();
  const [allProducts, setAllProducts] = useState({});

  async function getAllProducts() {
    const url = attachParams(ALL_PRODUCTS, {
      accountId: cookies?.userId,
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
            return (
              <div className="min-h-32 pb-6 pt-4" key={ind}>
                <Carousel
                  autoplay={
                    Array.isArray(layout?.cts) && layout?.cts?.length > 1
                  }
                  content={layout.cts || []}
                  isSingleData={layout.cts?.length === 1}
                />
              </div>
            );
          }
          if (layout?.ty === 'NOTIFICATION') {
            return null;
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
              <Heading title={layout?.t} subTitle={layout?.st} key={ind}>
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
          if (layout?.ty === 'AVAILABLE_PRODUCTS') {
            // setAllProducts(getAllProducts());
            return (
              <Heading title={layout?.t} subTitle={layout?.st} key={ind}>
                <AvaliableProductcard
                  layout={layout}
                  allProducts={allProducts}
                  loaderGetProducts={loaderGetProducts}
                />
              </Heading>
            );
          }
          if (layout?.ty === 'ACTIVE_PRODUCTS') {
            // setAllProducts(getAllProducts());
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
