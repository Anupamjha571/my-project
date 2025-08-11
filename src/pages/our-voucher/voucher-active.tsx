import Image from "next/image";

import Voucher from "@/components/our-voucher-components/payment-success-component/voucherpin.jsx";
import Term from "@/components/our-voucher-components/swiggy-voucher-components/term.jsx";
import Card from "@/components/our-voucher-components/voucher-history-component/card.jsx";
import DetailsTemplate from "@/templates/DetailsTemplate";

function History() {
  const card = [
    { heading: "Valid", value: "till 15 july 2025" },
    { heading: "Issued", value: "21 Jan 2025" },

    {
      heading: "Status",
      value: (
        <Image
          src="/active.svg"
          alt="expire"
          width={22}
          height={22}
          className="inline-block size-11 align-middle"
        />
      ),
    },
    { heading: "Amount paid", value: "₹1350" },
  ];
  const terms = [
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
    "Access Swiggy money from the account section in Swiggy App.",
  ];

  return (
    <>
      <DetailsTemplate
        heading={"Voucher Active"}
        className="mt-0  px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        {/* <div className="bg-[#F7F7F7] h-full w-full align-middle p-5 ">
        <div className="flex justify-between">
          <img src={arrow} />
          <img src={voice} />
        </div> */}

        <div className="  p-8 text-center  ">
          <Image
            src="/swiggy.svg"
            width={53}
            height={53}
            className="item-center mx-auto"
          />
          <h6> Swiggy Voucher</h6>
        </div>
        <div className=" w-full items-center p-4 text-center">
          <Card data={card} />
        </div>
        <div className=" mt-3 w-full p-4">
          <Voucher heading={"Voucher code and Pin"} />
        </div>

        <div className=" mt-3 w-full items-center p-4">
          <Term heading={"How to Redeem"} data={terms} />
        </div>
        <div className=" mt-3  w-full p-4">
          <Term heading={"Terms & conditions"} data={terms} />
        </div>
        <div className="p-5 ">
          <button className="mt-36 w-full rounded-full bg-[#244CA1]  py-3 font-semibold text-white-0">
            Go to home
          </button>
        </div>
      </DetailsTemplate>
    </>
  );
}

export default History;
