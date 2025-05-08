import React from 'react';

import { HomePageSectionNames } from '@/utils/constants';
import type { CtaType, SubType, TyType } from '@/utils/interfaceConstants';

import Accordion from '../accordion';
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
            return (
              <Heading title={layout?.t} subTitle={layout?.st} key={ind}>
                <div className="grid grid-cols-4 gap-5">
                  {layout?.cts?.map((ele, i: number) => (
                    <AvaliableProductcard key={i} data={ele} />
                  ))}
                </div>
              </Heading>
            );
          }
          if (layout?.ty === 'ACTIVE_PRODUCTS') {
            return (
              <Heading title={layout?.t} subTitle={layout?.st} key={ind}>
                {''}
              </Heading>
            );
          }
          return null;
        })}
    </div>
  );
};

export default DynamicLayout;
