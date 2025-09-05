import Image from 'next/image';
import React from 'react';

const Heading = () => {
  return (
    <div className="flex w-full flex-col items-center space-y-2  p-4">
      <div className="flex -space-x-2">
        <Image
          src="/payment-succeess.svg"
          alt="Group"
          width={23}
          height={23}
          className="inline-block size-12 rounded-full bg-white-0 ring-2 ring-[#BBEAC7]"
        />
        {/* <Image
          src="/swiggy.svg"
          width={23}
          height={23}
          alt="Swiggy"
          className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
        /> */}
      </div>
      <h4 className="mt-2 text-white-0">Purchase successful</h4>
      <h4 className="text-white-0">1350</h4>
      <h4 className="h-[23px] w-[122px] rounded-full border-2 border-transparent bg-white-0 text-center  text-[12px] text-green-500">
        You saved 150
      </h4>
    </div>
  );
};

export default Heading;
