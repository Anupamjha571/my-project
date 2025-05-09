import React from 'react';

import Header from '@/components/headerForDesktop';
import MobileHeader from '@/components/header';
import Intro from '@/components/product-details-components/intro';
import BasicRequirements from '@/components/product-details-components/basic-requirements';
import HowWorks from '@/components/product-details-components/how-works';
import Accordion from '@/components/accordion';
import {
  HomePageSectionNames,
  IntroductionScreenConstant,
} from '@/utils/constants';
import Heading from '@/components/home-page/heading';
import useWindowDimensions from '@/hooks/useWindowDimensions';

import IntroStrokeSvg from '@/public/intro-stroke.svg';
import Image from 'next/image';
import GrowthSvg from '@/public/growth.svg';
import Button from '@/components/Button';

const ProductDetails = () => {
  const { isDesktopView } = useWindowDimensions();

  const isLoading = false;
  return (
    <div className={`pb-10 ${isLoading ? 'opacity-35' : ''}`}>
      {isDesktopView ? (
        <>
          <Header />

          <div className="bg-white-300 px-11 pt-9">
            <Intro />
            <div className="py-11">
              <BasicRequirements />
            </div>
          </div>
          <div className="bg-blue-c4 px-11 py-9 ">
            <HowWorks />
          </div>
          <div className="bg-white-300 px-11 pt-9">
            <Heading
              title={IntroductionScreenConstant.HowWorks.title}
              subTitle={IntroductionScreenConstant.HowWorks.subTitle}
              className={'!py-0'}
            >
              <Accordion data={HomePageSectionNames.Faq.data} />
            </Heading>
          </div>
        </>
      ) : (
        <div className="bg-custom-g2 pb-5">
          <MobileHeader
            headerText={IntroductionScreenConstant.HowWorks.title}
          />
          <div
            className="p-4 bg-white-0 rounded-lg mx-4 my-6"
            style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
          >
            <div className="text-center flex flex-col gap-2">
              <div className="flex justify-center flex-col items-center">
                <label className="text-xs font-normal">Introducing</label>
                <Image src={IntroStrokeSvg} alt="IntroStrokeSvg" />
              </div>
              <h1 className="text-base font-medium">
                {IntroductionScreenConstant.heading}
              </h1>
              <p className="text-xs font-normal">
                {IntroductionScreenConstant.desc}
              </p>
            </div>
            <div className="my-4 flex justify-between">
              {[1, 2, 3]?.map((_, i) => (
                <div key={i}>
                  <Image src={GrowthSvg} alt="GrowthSvg" />
                  <p className="text-xs font-normal mt-1">Growth</p>
                </div>
              ))}
            </div>
            <Button
              btnName="Apply Now"
              btnType="primary"
              loader={false}
              className="my-4"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
