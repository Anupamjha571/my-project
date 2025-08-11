import Image from "next/image";
import Link from "next/link";
import Heading from "./heading";

const Fashion = () => {
  return (
    <>
      <Heading heading={"Discount on Premium Brands"} />
      <div className="flex flex-wrap gap-6  p-[16px]">
        {[1, 2, 3, 4].map((ele, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 bg-[#F6F4F4] rounded-xl p-2 w-[165px] h-[158px] relative"
            style={{
              backgroundImage: "url('/imaginebackground.svg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <Image
              src="/imagine.svg"
              alt="imagine"
              width={56}
              height={56}
              className="size-14 float-left rounded-full  "
            />
            <div className="w-full h-16 bg-white-0 rounded-lg items-center p-3 ">
              <label className="text-[#3B3E43] text-[11px]   font-medium block">
                Imagine apple store
              </label>
              <span className="flex gap-4 items-center justify-between mt-1">
                <h6 className="text-[#168819] text-[14px]  font-semibold ">
                  2.5% OFF
                </h6>
                <Image
                  src="/rightcirclearrow.svg"
                  width={56}
                  height={56}
                  className="size-5"
                />
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* 2 */} <Heading heading={"Save on everyday spends"} />
      <div className="flex flex-wrap gap-6 mt-2 p-[16px] ">
        {[1, 2, 3, 4].map((ele, i) => (
          <div
            className="flex flex-col  gap-2 bg-[#F6F4F4] rounded-xl p-2 w-[165px] h-[158px] relative "
            key={i}
          >
            <Image
              src="/uber.svg"
              width={56}
              height={56}
              alt="uber"
              className="w-14 h-14 float-left "
            />
            <div className="text-left">
              <label className="text-[#3B3E43] text-sm font-medium block">
                Uber
              </label>
              <span className="text-[#168819] text-sm font-semibold">
                6% off
              </span>
              <Image
                src="/car.svg"
                width={56}
                height={56}
                alt="Carsvg"
                className=" absolute right-0 bottom-0  w-[87px] h-[56px] rounded-br-xl"
              />
            </div>
          </div>
        ))}
      </div>
      {/* 3 */}
      <Heading heading="Enjoy Deals on Food and beverages" />
      <Link href="/our-voucher/brand-voucher">
        <div className="flex flex-wrap gap-6 mt-2 p-[16px] ">
          {[1, 2, 3, 4].map((ele, i) => (
            <div
              className="flex flex-col  gap-2 bg-[#F6F4F4] rounded-xl p-2 w-[165px] h-[158px] relative "
              key={i}
            >
              <Image
                src="/swiggy-icon.svg"
                width={56}
                height={56}
                alt="uber"
                className=" float-left size-14"
              />
              <div className="text-left mt-4">
                <label className="text-[#3B3E43] text-sm font-medium block">
                  Swiggy
                </label>
                <span className="text-[#168819] text-sm font-semibold">
                  10% off
                </span>
                <Image
                  src="/swiggy-delivery.svg"
                  width={56}
                  height={56}
                  alt="Carsvg"
                  className=" absolute right-0 bottom-0  rounded-br-xl"
                />
              </div>
            </div>
          ))}
        </div>
      </Link>
    </>
  );
};

export default Fashion;
