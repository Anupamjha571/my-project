import React from 'react';
import Carousel from './carousel';
import DefaultRail from './default-rail';
import { CtaType, SubType, TyType } from '@/utils/interfaceConstants';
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
    <div className='flex flex-col'>
      {layoutData &&
        layoutData?.map((layout, ind) => {
          if (layout?.ty === 'BANNER') {
            return (
              <div className='pt-4 pb-6 min-h-[8rem]' key={ind}>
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
          return null;
        })}
    </div>
  );
};

export default DynamicLayout;
