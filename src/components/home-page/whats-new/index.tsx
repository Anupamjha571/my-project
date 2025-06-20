import Image from 'next/image';
import React from 'react';

import WhatsNewImg from '@/public/what-new.svg';
import WhatsNewSvg from '@/public/whats-new.svg';
import { WhatsNewConstants } from '@/utils/constants';

import CardLayout from '../card-layout';

const WhatsNew = () => (
  <div className="pt-4 mb-7">
    <CardLayout heading="What’s new on Kredmint?" img={WhatsNewSvg}>
      <div className="flex flex-col gap-6">
        {WhatsNewConstants?.map((ele, i) => (
          <div className="flex items-center gap-5" key={i}>
            <Image src={WhatsNewImg} alt="WhatsNewImg" className="size-[9px]" />
            <label className="text-xs font-medium text-blue-c7 opacity-70">
              {ele}
            </label>
          </div>
        ))}
      </div>
    </CardLayout>
  </div>
);

export default WhatsNew;
