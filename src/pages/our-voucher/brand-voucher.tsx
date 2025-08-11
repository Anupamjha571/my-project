import Link from "next/link";

import Search from "@/components/our-voucher-components/brand-voucher-component/searchbar.jsx";
import Voucher from "@/components/our-voucher-components/brand-voucher-component/voucher.jsx";
import DetailsTemplate from "@/templates/DetailsTemplate";

function BrandVoucher() {
  return (
    <div className=" ">
      <DetailsTemplate
        heading={"Brand Voucher"}
        className="mt-0 overflow-hidden px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        <div className=" whitespace-nowrap bg-[#EDF2FF] p-4">
          <Search />
        </div>
        <Link href="/our-voucher/swiggy-voucher">
          <div className="p-4">
            <Voucher />
          </div>
        </Link>
      </DetailsTemplate>
    </div>
  );
}

export default BrandVoucher;
