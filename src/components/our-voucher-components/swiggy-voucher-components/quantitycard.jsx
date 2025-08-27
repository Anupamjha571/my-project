import React from "react";
import Image from "next/image";

const Quantity = ({
  selectedAmount,
  setSelectedAmount,
  quantity,
  setQuantity,
  setPurchasedAmount,
  data,
}) => {
  const handleSelectAmount = (amount) => {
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
      <h5 className="text-left mb-2">
        <b>Select Amount</b>
      </h5>
      <div className="bg-white-0 rounded-xl w-full h-full p-2 text-left shadow-sm mb-3">
        <div className="flex gap-4 pl-2 overflow-x-auto">
          {data?.multiCoupon?.map((item, i) => (
            <span
              key={i}
              onClick={() => handleSelectAmount(item.price)}
              className={`rounded-full px-5 py-2 mb-1 flex text-sm cursor-pointer shadow justify-between ${
                selectedAmount === item.price
                  ? "bg-[#477DFF] text-white-0"
                  : "bg-[#F2F5FF] text-[#477DFF]"
              }`}
            >
              {item.price}
            </span>
          ))}
        </div>
      </div>
      <h5 className="text-left mb-2">
        <b>Select Quantity</b>
      </h5>
      <div className="flex justify-between items-center gap-3 w-full p-3 bg-white-0 rounded-xl shadow-sm">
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
              ? "opacity-50 cursor-not-allowed"
              : ""
          }`}
        >
          <Image src="/add.svg" alt="add" width={33} height={34} />
        </button>
      </div>
    </>
  );
};

export default Quantity;
