import React from "react";
import Image from "next/image";
import Heading from "./heading-brandvoucher";

const Voucher = () => {
  return (
    <>
      <div className="flex items-center justify-between mt-4 ">
        <h5>125 vouchers</h5>
        <div className="flex items-center gap-2 text-[#477DFF] text-[12px] h-[33px] px-3 border-2 border-transparent rounded-full bg-[#F0F4FF] ">
          <Image
            src="/set.svg"
            alt="sort icon"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <span>Sort</span>
        </div>
      </div>

      <div className="mt-6 w-[500px] h-[600px] flex flex-col gap-4">
        {[1, 2, 3, 4, 5].map((ele, i) => (
          <div key={i}>
            <div className="flex items-center p-2 gap-4">
              <div className="size-14  rounded-2xl flex items-center justify-center">
                <Image
                  src="/swiggy.svg"
                  alt="Swiggy"
                  width={40}
                  height={40}
                  className="size-14"
                />
              </div>
              <div>
                <p className="text-[#3B3E43] text-sm font-medium">Swiggy</p>
                <p className="text-[#168819] text-base font-semibold">
                  5.5% off
                </p>
              </div>
            </div>
            <Image
              src="/line.svg"
              alt=""
              width={400}
              height={25}
              className=""
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Voucher;
