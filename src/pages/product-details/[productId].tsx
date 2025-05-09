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
          <div className=" mx-4 my-6">
            <div
              className="p-4 bg-white-0 rounded-lg"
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
                    <Image
                      src={GrowthSvg}
                      alt="GrowthSvg"
                      className="w-10 h-10"
                    />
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

            <header className="text-sm font-medium py-4">
              Benefits for you
            </header>
            <div
              className="p-4 bg-white-0 rounded-lg"
              style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
            >
              <div className="flex flex-col gap-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    <div className="flex gap-4 items-center">
                      <Image
                        src={GrowthSvg}
                        alt="GrowthSvg"
                        className="w-[22px] h-[21px]"
                      />
                      <p className="text-xs font-normal">
                        Fast processing with 95% approval rate.
                      </p>
                    </div>
                    <hr />
                  </div>
                ))}
              </div>
            </div>

            <header className="text-sm font-medium py-4">
              Basic requirements for loan
            </header>
            <div
              className="p-4 bg-white-0 rounded-lg"
              style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
            >
              <h3 className="text-xs font-medium text-gray-c15 mb-4">
                Minimum eligibility
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <div
                    key={i}
                    className="col-span-1 border border-solid border-custom-g2 rounded-lg"
                  >
                    <div className="bg-[#F5F8FF] p-3">
                      <div className="w-10 h-10 bg-white-0 rounded-[50px] flex items-center justify-center">
                        <Image
                          src={GrowthSvg}
                          alt="GrowthSvg"
                          className="w-8 h-8"
                        />
                      </div>
                    </div>
                    <p className="text-xs font-normal py-3 px-2">
                      Turnover of Rs 1 Crore
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="p-4 bg-white-0 rounded-lg mt-4"
              style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
            >
              <h3 className="text-xs font-medium text-gray-c15 mb-4">
                Documents required
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <div
                    key={i}
                    className="col-span-1 border border-solid border-custom-g2 rounded-lg"
                  >
                    <div className="bg-[#F5F8FF] p-3">
                      <div className="w-10 h-10 bg-white-0 rounded-[50px] flex items-center justify-center">
                        <Image
                          src={GrowthSvg}
                          alt="GrowthSvg"
                          className="w-8 h-8"
                        />
                      </div>
                    </div>
                    <p className="text-xs font-normal py-3 px-2">
                      Turnover of Rs 1 Crore
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <header className="text-sm font-medium py-4">FAQ</header>
            <Accordion data={HomePageSectionNames.Faq.data} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
