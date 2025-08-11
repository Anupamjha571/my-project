import React from "react";
import Image from "next/image";

const Quantity = () => {
  return (
    <>
      <div className=" bg-white-0 rounded-xl  w-full h-full p-3  mt-3 text-left">
        <h4 className="p-3 ">Select Amount</h4>
        <div className="mt-2 flex gap-7 pl-3">
          {["500", "1000", "1500", "2000"].map((item, i) => (
            <span
              key={i}
              className="rounded-full px-4 py-2 flex  text-sm cursor-pointer shadow bg-[#F2F5FF] text-[#477DFF]  justify-between"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="flex  justify-between gap-3 w-full p-3 mt-3   bg-white-0 rounded-xl ">
        <h4>Select Quantity</h4>

        <Image
          src="/subtract.svg"
          alt="subtract"
          width={33}
          height={34}
        ></Image>

        <Image src="/add.svg" alt="add" width={33} height={34}></Image>
      </div>
    </>
  );
};

export default Quantity;
