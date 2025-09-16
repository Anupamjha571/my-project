import Image from 'next/image';
import React from 'react';

const Heading = ({ status, totalPrice }) => {
  return (
    <div className="flex w-full flex-col items-center space-y-2 p-4">
      <div className="flex ">
        <Image
          src={'/payment-success-tick.svg'}
          alt="Payment Status"
          width={23}
          height={23}
          className="inline-block size-12 rounded-full bg-white-0 ring-2 ring-[#BBEAC7]"
        />
      </div>
      <h4 className="mt-2 text-white-0">Payment: Successful</h4>
      <h4 className="text-white-0">₹ {totalPrice}</h4>
    </div>
  );
};

export default Heading;
