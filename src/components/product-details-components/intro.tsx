import Image from 'next/image';
import React from 'react';

import { IntroductionScreenConstant } from '@/utils/constants';

import Button from '../Button';

interface IntroProps {
  ele: {
    t: string;
    st: string;
    cts: {
      ty: string;
      icon: string;
      t: string;
    }[];
  };
  onApplyNow: () => void;
}

const Intro: React.FC<IntroProps> = ({ ele, onApplyNow }) => {
  return (
    <div className="flex justify-between rounded-[22px] bg-white-0 p-6 text-black-c5">
      <div>
        <label className="text-base font-normal">Introducing</label>
        <h1 className="mb-3 mt-6 text-2xl font-medium">{ele?.t}</h1>
        <p className="mb-12 text-xl font-normal">{ele?.st}</p>

        <label className="text-lg font-semibold">
          {IntroductionScreenConstant.label}
        </label>
        <div className="mt-8 grid grid-cols-2 gap-6">
          {ele?.cts?.map((cardData, i: number) => {
            if (cardData?.ty !== 'QUESTIONNAIRE')
              return (
                <div className="col-span-1 flex gap-3" key={i}>
                  <Image
                    src={cardData?.icon}
                    alt="RightTick"
                    className="size-6"
                    width={24}
                    height={24}
                    loading="lazy"
                  />
                  <p className="text-sm font-normal">{cardData?.t}</p>
                </div>
              );
            return null;
          })}
        </div>
        <div className="mt-14 w-80">
          <Button
            btnName="Apply Now"
            btnType="primary"
            loader={false}
            onClick={onApplyNow}
          />
        </div>
      </div>
    </div>
  );
};

export default Intro;
