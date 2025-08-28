import React from "react";
import Image from "next/image";

const Payment = ({
  heading,
  selectedAmount,
  discount,
  totalAmount,
  totalPayable,
  discountAmount,
}) => {
  return (
    <>
      <h2 className="font-semibold">{heading}</h2>

      <div className="w-full h-full rounded-[11px] border border-[#FAFAFA] bg-white-0 shadow-[0_1px_4px_0_rgba(142,142,142,0.25)] mt-2 p-4  text-[12px] ">
        <span className="flex justify-between mb-4 ">
          <h6>Total Payment </h6> {selectedAmount}
        </span>
        <span className="flex justify-between text-green-500">
          <h6>Discount ({discount})%</h6> {discountAmount}
        </span>
        <Image
          src="/line.svg"
          width={56}
          height={56}
          className="w-full p-0.5 my-4"
        />
        <span className="flex justify-between mt-4">
          <h6>Total Payable </h6> ₹{totalPayable}
        </span>
      </div>
    </>
  );
};

export default Payment;
