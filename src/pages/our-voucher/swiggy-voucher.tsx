import Image from "next/image";
import Link from "next/link";

import Payment from "@/components/our-voucher-components/swiggy-voucher-components/paymentcard.jsx";
import Quantity from "@/components/our-voucher-components/swiggy-voucher-components/quantitycard.jsx";
import Card from "@/components/our-voucher-components/swiggy-voucher-components/swiggy-voucher-card.jsx";
import Term from "@/components/our-voucher-components/swiggy-voucher-components/term.jsx";
import DetailsTemplate from "@/templates/DetailsTemplate";

function SwiggyVoucher() {
  const terms = [
    "Access Swiggy money from the account section in Swiggy App.",
    "Transfer or refund of Swiggy money is not permissible.",
    "Valid only for Swiggy app payments.",
  ];
  const value = [
    { name: "Total Payment", data: "₹1500" },
    { name: "Swiggy Discount", data: "-₹150" },
    { name: "Total Payable", data: "₹1350" },
  ];

  return (
    <>
      <div>
        <DetailsTemplate
          heading={"Swiggy Voucher"}
          className="mt-0  px-0"
          paddingX="px-0"
          headerBottomMargin="mb-0"
          paddingY="py-0"
        >
          {/* <div className="flex justify-between p-4 ">
        <div className="flex ">
          <Image
            src="/BackArrow.svg"
            alt="Back Arrow"
            width={24}
            height={24}
            className="pr-3"
          />
          <h4>Swiggy Voucher</h4>
        </div>
        <Image src="/HeadPhoneIcon.svg" alt="Support" width={24} height={24} />
      </div> */}

          <div className="size-full bg-[#F7F7F7] p-5">
            <div className="item center">
              <Card />
            </div>
            <div className="mt-4 text-center">
              <p className="text-[14px] text-green-600">5% OFF</p>
              <div className="flex justify-center gap-2 text-[20px]">
                <h4 className="font-semibold">₹1350 </h4>
                <Image
                  src="/₹1500.svg"
                  alt="Original Price"
                  width={40}
                  height={24}
                />
              </div>
              <p className="text-[14px] text-green-600">You saved ₹150</p>
              <Quantity />
            </div>

            <div className="items-center">
              <Term heading="How to Redeem" data={terms} showTab={true} />
            </div>
            <div className="mt-3.5">
              <Term heading="Terms & conditions" data={terms} showTab={false} />
            </div>
            <div className="mt-3.5">
              <Payment heading="Payment summary" data={value} />
            </div>
            <Link href="/our-voucher/payment-success">
              <button className="mt-16 w-full rounded-full bg-[#244CA1] py-3 font-semibold text-white-0">
                Proceed to pay ₹1350
              </button>
            </Link>
          </div>
        </DetailsTemplate>
      </div>
    </>
  );
}

export default SwiggyVoucher;
