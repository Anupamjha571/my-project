import React from 'react';
import Heading from '../home-page/heading';
import { IntroductionScreenConstant } from '@/utils/constants';
import Card from './card';

const BasicRequirements = () => {
  return (
    <div>
      <Heading
        title={IntroductionScreenConstant.BasicRequirements.title}
        subTitle={IntroductionScreenConstant.BasicRequirements.subTitle}
        className={'!py-0'}
      >
        <div className="flex gap-5">
          {IntroductionScreenConstant.BasicRequirements.cards?.map(
            (ele, i: number) => (
              <Card key={i} ele={ele} />
            )
          )}
        </div>
      </Heading>
    </div>
  );
};

export default BasicRequirements;
