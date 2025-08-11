import Link from "next/link";

import Successheading from "@/components/our-voucher-components/payment-success-component/success.jsx";
import Voucherpin from "@/components/our-voucher-components/payment-success-component/voucherpin.jsx";
import Swiggyvoucher from "@/components/our-voucher-components/swiggy-voucher-components/swiggy-voucher-card.jsx";
import Term from "@/components/our-voucher-components/swiggy-voucher-components/term.jsx";
import DetailsTemplate from "@/templates/DetailsTemplate";

function PaymentPage() {
  const terms = [
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
  ];

  return (
    <>
      <div className="bg-gradient-to-t from-[#0E8012] to-[#0CA110]">
        <DetailsTemplate
          heading={"Payment complete"}
          className="mt-0 px-0"
          paddingX="px-0"
          headerBottomMargin="mb-0"
          paddingY="py-0"
          customHeaderStyle={"bg-[#0CA110] text-white-0"}
          arrowClass={"invert"}
        >
          {/* <div className="flex justify-between p-5">
          <Image src="/BackArrow.svg" width={23} height={23} />

          <Image src="/HeadphoneIcon.svg" width={23} height={23} />
        </div> */}
          <div className=" items-center p-5  ">
            <Successheading />
          </div>

          <div className="size-full   overflow-hidden rounded-t-2xl bg-white-0 shadow-lg ">
            <div className=" item center p-5">
              <Swiggyvoucher />
            </div>

            <div className=" items-center p-5">
              <Voucherpin />
            </div>

            <div className=" items-center p-5">
              <Term heading={"How to Redeem"} data={terms} />
            </div>
            <div className="p-5">
              <Term heading={"Terms & conditions"} data={terms} />
            </div>
            <div className="p-5">
              <Link href="/our-voucher/history">
                <button className="mt-36 w-full rounded-full bg-[#244CA1]  py-3 font-semibold text-white-0">
                  Go to home
                </button>
              </Link>
            </div>
          </div>
        </DetailsTemplate>
      </div>
    </>
  );
}

export default PaymentPage;
