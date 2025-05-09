import Image from 'next/image';
import React from 'react';

import RightTIck from '@/public/green-right-tick.svg';
import { IntroductionScreenConstant } from '@/utils/constants';
import Button from '../Button';

const Intro = () => {
  return (
    <div className="rounded-[22px] bg-white-0 p-6 text-black-c5 flex justify-between">
      <div>
        <label className="text-base font-normal">Introducing</label>
        <h1 className="text-2xl font-medium mt-6 mb-3">
          {IntroductionScreenConstant.heading}
        </h1>
        <p className="text-xl font-normal mb-12">
          {IntroductionScreenConstant.desc}
        </p>

        <label className="text-lg font-semibold">
          {IntroductionScreenConstant.label}
        </label>
        <div className="mt-8 grid grid-cols-2 gap-6">
          {IntroductionScreenConstant.ques?.map((ele: string, i: number) => (
            <div className="col-span-1 flex gap-3" key={i}>
              <Image src={RightTIck} alt="RightTick" />
              <p className="font-normal text-sm">{ele}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 w-80">
          <Button btnName="Apply Now" btnType="primary" loader={false} />
        </div>
      </div>
    </div>
  );
};

export default Intro;
