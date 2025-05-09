import { IntroductionScreenConstant } from '@/utils/constants';
import React from 'react';
import Heading from '../home-page/heading';
import Card from './card';

const HowWorks = () => {
  return (
    <div>
      <Heading
        title={IntroductionScreenConstant.HowWorks.title}
        subTitle={IntroductionScreenConstant.HowWorks.subTitle}
        className={'!py-0'}
      >
        <div className="flex gap-5">
          {IntroductionScreenConstant.HowWorks.cards?.map((ele, i: number) => (
            <Card key={i} ele={ele} />
          ))}
        </div>
      </Heading>
    </div>
  );
};

export default HowWorks;
