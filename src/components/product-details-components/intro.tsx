import Image from 'next/image';
import React from 'react';

import Button from '../Button';

interface IntroProps {
  ele: {
    t: string;
    st: string;
    question: string;
    icon: string;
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
    <div className="flex justify-between rounded-[22px] bg-white-0 p-6 text-black-c5 gap-6 items-center">
      <div className="basis-[55%]">
        <label className="text-base font-normal">Introducing</label>
        <h1 className="mb-3 mt-6 text-2xl font-medium">{ele?.t}</h1>
        <p className="mb-12 text-xl font-normal">{ele?.st}</p>

        <label className="text-lg font-semibold">{ele?.question}</label>
        <div className="mt-8 grid grid-cols-2 gap-6">
          {ele?.cts?.map((cardData, i: number) => (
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
          ))}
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
      <div className="w-96 h-72 object-center basis-2/5">
        <Image
          src={ele?.icon}
          alt="Hero Logo"
          width={100}
          height={100}
          className="size-full"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default Intro;
