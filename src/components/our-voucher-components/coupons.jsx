import React from "react";
import Image from "next/image";
import Heading from "./heading";
import SwiggyImage from "../../../public/swiggy.svg";

const Coupons = () => {
  return (
    <>
      <Heading heading={"Popular brands"} />
      <div className="grid gap-5 grid-cols-3 sm:grid-co mt-5 justify-between ">
        {[1, 2, 3, 4, 5, 6].map((ele, i) => (
          <div className="flex flex-col gap-2 items-center " key={i}>
            <Image src={SwiggyImage} alt="SwiggyImg" className="size-14 " />

            <div className="flex flex-col text-center">
              <label className="text-[#3B3E43] text-[12px] font-medium">
                Swiggy
              </label>
              <span className="text-[#168819] text-[12px] font-semibold">
                5.5% off
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Coupons;
