import React from 'react';

import type { PaymentProp } from '@/utils/interfaceConstants';

const Payment: React.FC<PaymentProp> = ({
  heading,
  selectedAmount,
  discount,
  totalPayable,
  discountAmount,
}) => {
  return (
    <>
      <h2 className="font-semibold">{heading}</h2>

      <div className="mt-2 size-full rounded-xl border border-gray-50 bg-white-0 p-4 text-xs shadow-sm ">
        <span className="mb-4 flex justify-between ">
          <h6>Total Payment </h6> ₹{selectedAmount}
        </span>
        {discountAmount > 0 && (
          <span className="flex justify-between text-green-10">
            <h6>Discount ({discount})%</h6> -₹{discountAmount}
          </span>
        )}
        <hr></hr>
        <div className="mt-4 flex justify-between">
          <p className="text-sm font-bold">Total Payable </p>
          <p className="text-sm font-bold"> ₹{totalPayable}</p>
        </div>
      </div>
    </>
  );
};

export default Payment;
