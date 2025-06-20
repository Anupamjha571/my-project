import React from 'react';

import Heading from '../home-page/heading';
import Card from './card';

interface BasicRequirementsProps {
  ele: {
    st: string;
    t: string;
    cts: {
      ty: string;
      t: string;
      st: string;
      icon: string;
    }[];
  };
}

const BasicRequirements: React.FC<BasicRequirementsProps> = ({ ele }) => {
  return (
    <div className="pt-11">
      <Heading title={ele?.t} subTitle={ele?.st} className={'!py-0'}>
        <div className="flex gap-5">
          {ele?.cts?.map((cardData, i: number) => {
            if (cardData?.ty === 'CARD') return <Card key={i} ele={cardData} />;
            return null;
          })}
        </div>
      </Heading>
    </div>
  );
};

export default BasicRequirements;
