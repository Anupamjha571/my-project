import Image from 'next/image';
import React from 'react';

import SecureSvg from '@/public/secure.svg';
import { SeecureText } from '@/utils/constants';

const OnBoardingCard = () => {
  return (
    <div className="m-auto">
      <div className="rounded-t-lg bg-white-0 p-8">OnBoardingCard</div>
      <div className="rounded-b-lg">
        <label className="flex items-center justify-center gap-2 bg-blue-c3 py-4 text-xs font-normal">
          <Image src={SecureSvg} alt="SecureSvg" />
          {SeecureText}
        </label>
      </div>
    </div>
  );
};

export default OnBoardingCard;
