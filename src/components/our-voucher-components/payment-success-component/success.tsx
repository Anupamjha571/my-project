import React from "react";
import Image from "next/image";

const Heading = () => {
  return (
    <div className="flex flex-col items-center space-y-2 w-full  p-4">
      <div className="flex -space-x-2">
        <Image
          src="/payment-succeess.svg"
          alt="Group"
          width={23}
          height={23}
          className="inline-block h-12 w-12 rounded-full ring-2 ring-[#BBEAC7] bg-white-0"
        />
        <Image
          src="/swiggy.svg"
          width={23}
          height={23}
          alt="Swiggy"
          className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
        />
      </div>
      <h4 className="text-white-0 mt-2">Purchase successful</h4>
      <h4 className="text-white-0">1350</h4>
      <h4 className="text-green-500 bg-white-0 border-2 border-transparent rounded-full text-center text-[12px]  w-[122px] h-[23px]">
        You saved 150
      </h4>
    </div>
  );
};

export default Heading;
