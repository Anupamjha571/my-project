// src/components/ProductDetails.tsx
import React from 'react';
import Header from '@/components/headerForDesktop';
import MobileHeader from '@/components/header';
import Intro from '@/components/product-details-components/intro';
import BasicRequirements from '@/components/product-details-components/basic-requirements';
import HowWorks from '@/components/product-details-components/how-works';
import Accordion from '@/components/accordion';
import Heading from '@/components/home-page/heading';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import GrowthSvg from '@/public/growth.svg';
import Image from 'next/image';
import Button from '@/components/Button';
import {
  HomePageSectionNames,
  IntroductionScreenConstant,
} from '@/utils/constants';
import IntroSection from '@/components/product-details-components/mobile-screen/intro-section';
import GrowthList from '@/components/product-details-components/mobile-screen/growth-details';
import BenefitCardList from '@/components/product-details-components/mobile-screen/benefits-card';
import RequirementGrid from '@/components/product-details-components/mobile-screen/requirement-card';

const Title = ({ title }: { title: string }) => (
  <header className="text-sm font-medium py-4">{title}</header>
);

const DesktopView = () => (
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
);

const MobileView = () => (
  <div className="bg-custom-g2 pb-5">
    <MobileHeader headerText={IntroductionScreenConstant.HowWorks.title} />
    <div className="mx-4 my-6">
      <div
        className="p-4 bg-white-0 rounded-lg"
        style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
      >
        <IntroSection />
        <GrowthList />
        <Button
          btnName="Apply Now"
          btnType="primary"
          loader={false}
          className="my-4"
        />
      </div>

      <Title title={'Benefits for you'} />
      <div
        className="p-4 bg-white-0 rounded-lg"
        style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
      >
        <BenefitCardList />
      </div>

      <Title title={'Basic requirements for loan'} />
      <div
        className="p-4 bg-white-0 rounded-lg"
        style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
      >
        <h3 className="text-xs font-medium text-gray-c15 mb-4">
          Minimum eligibility
        </h3>
        <RequirementGrid />
      </div>

      <div
        className="p-4 bg-white-0 rounded-lg mt-4"
        style={{ boxShadow: '0px 0px 10.4px 0px #EFEFEF' }}
      >
        <h3 className="text-xs font-medium text-gray-c15 mb-4">
          Documents required
        </h3>
        <RequirementGrid />
      </div>

      <Title title={'FAQ'} />
      <Accordion data={HomePageSectionNames.Faq.data} />
    </div>
  </div>
);

const ProductDetails = () => {
  const { isDesktopView } = useWindowDimensions();
  const isLoading = false;

  return (
    <div className={`pb-10 ${isLoading ? 'opacity-35' : ''}`}>
      {isDesktopView ? <DesktopView /> : <MobileView />}
    </div>
  );
};

export default ProductDetails;
