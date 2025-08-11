import React from "react";
import Image from "next/image";

const Voucher = () => {
  return (
    <div>
      <div className="mt-0">
        <h3 className="text-[16px]">Voucher code and pin</h3>
        {[
          { value: "", code: "", pin: "" },
          { value: "", code: "", pin: "" },
        ].map((voucher, i) => (
          <div
            key={i}
            className="mt-4 rounded-[11px] border border-[#FAFAFA] bg-white-0 shadow-[0_1px_4px_0_rgba(142,142,142,0.25)]  "
          >
            <div className=" justify-between items-center  p-2 rounded-md mt-1">
              <input className="text-black " placeholder="Voucher value" />
            </div>
            <Image
              src="/line.svg"
              width={96}
              height={12}
              className="w-96 pl-3 pr-5 "
            />

            <div className="flex justify-between items-center  p-2 rounded-md mt-1">
              <input className="text-black " placeholder="Voucher code" />
              <div className="text-blue-600  cursor-pointer bg-[#F2F5FF] rounded-[12px] text-[12px] p-[8px]">
                Copy code
              </div>
            </div>

            <Image
              src="/line.svg"
              width={96}
              height={23}
              className="w-96  pl-3 pr-5 "
            />
            <div className=" justify-between items-center  p-2 pb-5 rounded-md mt-1">
              <input className="text-black " placeholder="Voucher PIN" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Voucher;
