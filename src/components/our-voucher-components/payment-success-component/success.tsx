import Image from 'next/image';
import React from 'react';

const Heading = ({ status }) => {
  const Success = status?.status === 'Active';

  return (
    <div className="flex w-full flex-col items-center space-y-2 p-4">
      <div className="flex ">
        <Image
          src={Success ? '/payment-success-tick.svg' : '/payment-failed.svg'}
          alt="Payment Status"
          width={23}
          height={23}
          className={`inline-block size-12 rounded-full bg-white-0 ring-2 ${
            Success ? 'ring-[#BBEAC7]' : 'ring-[#F8C7C7]'
          }`}
        />
      </div>
      <h4 className="mt-2 text-white-0">
        {Success ? 'Payment: Successful' : 'Payment: Failed'}
      </h4>
      <h4 className="text-white-0">₹ {status?.price}</h4>
    </div>
  );
};

export default Heading;
