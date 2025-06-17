import Image from 'next/image';
import React from 'react';

import SafeDataImg from '@/public/safe-data.svg';
import { LoginScreenText } from '@/utils/constants';

import CardLayout from '../card-layout';

const SafeData = () => (
  <CardLayout heading="Your data is 100% safe and secure" img={SafeDataImg}>
    <div className="mt-3 flex gap-5">
      {LoginScreenText?.secureConstants?.map((ele, i) => (
        <div className="flex flex-1 flex-col items-center" key={i}>
          <div className="mb-3 flex size-9 items-center justify-center rounded-[50px] bg-blue-c9">
            <Image src={ele?.logo} alt={`${ele?.logo}`} className="" />
          </div>
          <h3 className="text-center text-xxs font-thin text-[#767676]">
            {ele?.title}
          </h3>
          <h3 className="text-center text-xs font-thin text-blue-c7">
            {ele?.subTitle}
          </h3>
        </div>
      ))}
    </div>
  </CardLayout>
);

export default SafeData;
