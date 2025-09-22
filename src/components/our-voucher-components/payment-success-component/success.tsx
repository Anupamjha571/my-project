import Image from 'next/image';
import React from 'react';

const Heading = ({
  status,
  totalPrice,
}: {
  status: any;
  totalPrice: number;
}) => {
  const isActive = status?.status === 'COMPLETED';

  return (
    <div
      className={
        isActive
          ? 'bg-gradient-to-t from-[#0E8012] to-[#0CA110]'
          : 'bg-gradient-to-t from-[#A11010] to-[#ad1f1f]'
      }
    >
      <div className="flex size-full flex-col items-center space-y-2 p-24 ">
        <div className="flex">
          <Image
            src={isActive ? '/payment-success-tick.svg' : '/payment-failed.svg'}
            alt="Payment Status"
            width={23}
            height={23}
            className={`inline-block size-12 rounded-full bg-white-0 ring-2 ${
              isActive ? 'ring-[#BBEAC7]' : 'ring-[#F5B5B5]'
            }`}
          />
        </div>
        <h4 className="mt-2 text-white-0">
          Payment: {isActive ? 'Successful' : 'Failed'}
        </h4>
        <h4 className="text-white-0">₹ {totalPrice}</h4>
      </div>
    </div>
  );
};

export default Heading;
