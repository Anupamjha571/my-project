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

      <div className="mt-2 size-full rounded-[11px] border border-[#FAFAFA] bg-white-0 p-4 text-[12px] shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] ">
        <span className="mb-4 flex justify-between ">
          <h6>Total Payment </h6> ₹{selectedAmount}
        </span>
        <span className="flex justify-between text-green-500">
          <h6>Discount ({discount})%</h6> -₹{discountAmount}
        </span>
        <hr></hr>

        <span className="mt-4 flex justify-between">
          <h6>Total Payable </h6> ₹{totalPayable}
        </span>
      </div>
    </>
  );
};

export default Payment;
