import React from "react";

import Image from "next/image";
import More from "../../../public/left-more.svg";

const Bheading = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h4> Brand vouchers</h4>
        <Image
          src={More}
          alt="More"
          className="w-6 h-4 pl-3  bg-white shrink-0"
        />
      </div>

      <div className="flex justify-between text-sm text-black  mt-3 border-2 border-transparent shadow-sm rounded-full bg-white w-99 h-[65px] align-center pl-3 p-2">
        <div className="text-center">
          ₹110 <br />
          <span className="text-xs text-center text-gray-500">
            Total money saved
          </span>
        </div>
        <div>
          10 <br />
          <span className="text-xs text-center text-gray-500">
            Vouchers bought
          </span>
        </div>
      </div>
    </>
  );
};

export default Bheading;
