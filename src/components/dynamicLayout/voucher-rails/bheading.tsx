import Image from 'next/image';
import React from 'react';

import More from '../../../public/left-more.svg';

const Bheading = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h4> Brand vouchers</h4>
        <Image
          src={More}
          alt="More"
          className="bg-white h-4 w-6  shrink-0 pl-3"
        />
      </div>

      <div className="text-black bg-white w-99 align-center  mt-3 flex h-[65px] justify-between rounded-full border-2 border-transparent p-2 pl-3 text-sm shadow-sm">
        <div className="text-center">
          ₹110 <br />
          <span className="text-center text-xs text-gray-500">
            Total money saved
          </span>
        </div>
        <div>
          10 <br />
          <span className="text-center text-xs text-gray-500">
            Vouchers bought
          </span>
        </div>
      </div>
    </>
  );
};

export default Bheading;
