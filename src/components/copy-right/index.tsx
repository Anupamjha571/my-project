import Image from 'next/image';
import React from 'react';

import IndiaSvg from '@/public/india.svg';

const CopyRight = () => (
  <div className="flex flex-col items-center justify-center gap-4 pb-4 text-xs font-normal text-blue-c7">
    <div className="flex items-center gap-2">
      <div className="flex size-[18px] items-center justify-center rounded-[50px] border border-solid border-blue-c7">
        c
      </div>
      <label className="">
        2025 Kredmint Technologies Private Limited. All rights reserved.
      </label>
    </div>
    <div className="flex items-center gap-2">
      <h6>Made in India</h6>
      <Image src={IndiaSvg} alt="IndiaSvg" />
    </div>
  </div>
);

export default CopyRight;
