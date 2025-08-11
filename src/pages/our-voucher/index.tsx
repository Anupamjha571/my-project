import Image from "next/image";
import Link from "next/link";

import Cardheading from "@/components/our-voucher-components/bheading";
import Category from "@/components/our-voucher-components/category.jsx";
import Couponscard from "@/components/our-voucher-components/coupons.jsx";
import Fashion from "@/components/our-voucher-components/fashion.jsx";

import Bottom from "../../../public/bottom.svg";
import Right from "../../../public/right-vector.svg";

function OurVouchers() {
  return (
    <div className="overflow-hidden">
      <div className="p-4 ">
        <Cardheading />
      </div>
      <div className="p-4 ">
        <Link href="/our-voucher/brand-voucher">
          <Couponscard />
        </Link>
      </div>
      <div className="size-full p-4">
        <Category />
      </div>

      <div className="size-full p-4">
        <Fashion />
      </div>

      <div className="  mb-16 items-center p-5  ">
        <Link
          href="#"
          className="mt-3 flex size-full items-center justify-center gap-2 rounded-full border-2 border-transparent bg-[#F3F8FF] p-3 px-10 text-sm  text-[#477DFF]"
        >
          <h4>Explore all 100+ brands</h4>
          <Image src={Right} />
        </Link>
      </div>

      <Image src={Bottom} alt="Bottom icon" className="w-full" />
    </div>
  );
}

export default OurVouchers;
