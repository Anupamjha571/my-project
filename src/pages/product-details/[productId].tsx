import React from 'react';

import Header from '@/components/headerForDesktop';
import Intro from '@/components/product-details-components/intro';
import BasicRequirements from '@/components/product-details-components/basic-requirements';
import HowWorks from '@/components/product-details-components/how-works';
import Accordion from '@/components/accordion';
import {
  HomePageSectionNames,
  IntroductionScreenConstant,
} from '@/utils/constants';
import Heading from '@/components/home-page/heading';

const ProductDetails = () => {
  const isLoading = false;
  return (
    <div className={`pb-10 ${isLoading ? 'opacity-35' : ''}`}>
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
    </div>
  );
};

export default ProductDetails;
