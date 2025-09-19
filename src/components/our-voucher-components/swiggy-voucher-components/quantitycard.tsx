import Image from 'next/image';
import React from 'react';

import type { QuantityProps } from '@/utils/interfaceConstants';

const Quantity: React.FC<QuantityProps> = ({
  selectedAmount,
  setSelectedAmount,
  quantity,
  setQuantity,
  setPurchasedAmount,
  data,
}) => {
  const handleSelectAmount = (amount: number) => {
    setSelectedAmount(amount);
    setPurchasedAmount(amount * quantity);
  };

  const decrement = () => {
    const newQuantity = quantity > 1 ? quantity - 1 : 1;
    setQuantity(newQuantity);
    setPurchasedAmount(selectedAmount * newQuantity);
  };

  const increment = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    setPurchasedAmount(selectedAmount * newQuantity);
  };

  return (
    <>
      <h5 className="mb-2 text-left">
        <b>Select Amount</b>
      </h5>
      <div className="mb-3 size-full rounded-xl bg-white-0 p-2 text-left shadow-sm">
        <div className="flex gap-4 overflow-x-auto pl-2">
          {data?.multiCoupon?.map((item, i) => (
            <span
              key={i}
              onClick={() => handleSelectAmount(item.price)}
              className={`mb-1 flex cursor-pointer justify-between rounded-full px-5 py-2 text-sm shadow ${
                selectedAmount === item.price
                  ? 'bg-[#477DFF] text-white-0'
                  : 'bg-[#F2F5FF] text-[#477DFF]'
              }`}
            >
              {item.price}
            </span>
          ))}
        </div>
      </div>
      <h5 className="mb-2 text-left">
        <b>Select Quantity</b>
      </h5>
      <div className="flex w-full items-center justify-between gap-3 rounded-xl bg-white-0 p-3 shadow-sm">
        <button onClick={decrement} aria-label="Subtract quantity">
          <Image src="/subtract.svg" alt="subtract" width={33} height={34} />
        </button>
        <span className="text-lg font-semibold">{quantity}</span>
        <button
          onClick={increment}
          aria-label="Add quantity"
          disabled={selectedAmount * quantity === data?.maxRedemption}
          className={`${
            selectedAmount * quantity === data?.maxRedemption
              ? 'cursor-not-allowed opacity-50'
              : ''
          }`}
        >
          <Image src="/add.svg" alt="add" width={33} height={34} />
        </button>
      </div>
    </>
  );
};

export default Quantity;
