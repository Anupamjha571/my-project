import React from 'react';
import Image from 'next/image';
import Heading from './heading';

import air from '../../../public/air.svg';

import uber from '../../../public/uber.svg';

import mmt from '../../../public/mmt.svg';

const category = () => {
  return (
    <>
      <Heading heading={'By Category'} />
      <div className="h-[250px] w-full overflow-x-auto">
        <div className="grid grid-cols-3 gap-5 mt-6 w-[500px] overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {[1, 2, 3, 4, 5, 6].map((ele, i) => (
            <div
              key={i}
              className=" border border-solid border-[#FAFAFA] p-2] shadow rounded-2xl"
            >
              <h4 className="pl-[8px] text-[12px]">Travel</h4>
              <span className="gap-[8px] pl-[8px] text-[12px] text-[#168819]">
                UpTo 25% off
              </span>
              <div className="mt-3 flex -space-x-2 overflow-hidden float-right">
                <Image
                  className="inline-block rounded-full ring-2 ring-white-0 size-[29px]"
                  src={air}
                  alt="airindia"
                />
                <Image
                  className="inline-block rounded-full ring-2 ring-transparent size-[29px]"
                  src={mmt}
                  alt="mmt"
                />
                <Image
                  className="inline-block rounded-full ring-2 ring-transparent size-[29px]"
                  src={uber}
                  alt="uber"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default category;
