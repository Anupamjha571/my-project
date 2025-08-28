import type { GetServerSidePropsContext } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

import Payment from "@/components/our-voucher-components/swiggy-voucher-components/paymentcard.jsx";
import Quantity from "@/components/our-voucher-components/swiggy-voucher-components/quantitycard.jsx";
import Card from "@/components/our-voucher-components/swiggy-voucher-components/swiggy-voucher-card.jsx";
import Term from "@/components/our-voucher-components/swiggy-voucher-components/term.jsx";
import useNewHttp from "@/hooks/useNewHttp";
import DetailsTemplate from "@/templates/DetailsTemplate";
import { GET_COUPON_BY_ID, GET_DISCOUNT_VOUCHER } from "@/utils/APIConstant";
import { fetchWithAuth } from "@/utils/helper";

function Voucher({ data, categoryData }) {
  const router = useRouter();

  const [purchasedAmount, setPurchasedAmount] = useState();
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();

  // const value = [
  //   { name: "Total Payment", data: "₹1500" },
  //   { name: "Swiggy Discount", data: "-₹150" },
  //   { name: "Total Payable", data: "₹1350" },
  // ];

  const [selectedAmount, setSelectedAmount] = useState(
    data?.payload?.multiCoupon[0].price || 0
  );
  const discountToCustomer =
    categoryData?.payload?.[0]?.discountToCustomer || 0;

  const [quantity, setQuantity] = useState(1);
  const totalAmount = selectedAmount * quantity;
  const discountAmount = Math.round((totalAmount * discountToCustomer) / 100);
  const totalPayable = totalAmount - discountAmount;

  return (
    <>
      <div>
        <DetailsTemplate
          heading={`${router?.query?.name} Voucher`}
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
            <div className="items-center">
              <Card
                cardName={router?.query?.name}
                data={data?.payload}
                purchasedAmount={purchasedAmount}
                selectedAmount={selectedAmount * quantity}
                quantity={quantity}
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-[14px] text-green-600">
                {discountToCustomer}% OFF
              </p>
              <div className="flex items-center justify-center gap-2 text-[20px]">
                <span className="font-semibold">₹{totalPayable} </span>
                <span className="text-[16px] text-gray-0">
                  <del> {selectedAmount * quantity}</del>
                </span>
              </div>
              <p className="text-[14px] text-green-600">
                You saved ₹ {discountAmount}
              </p>
              <Quantity
                setPurchasedAmount={setPurchasedAmount}
                data={data?.payload}
                selectedAmount={selectedAmount}
                setSelectedAmount={setSelectedAmount}
                quantity={quantity}
                setQuantity={setQuantity}
              />
            </div>

            {data?.payload?.redeem &&
              Object.keys(data?.payload?.redeem).length > 0 && (
                <div className="mt-3 items-center">
                  <Term
                    heading="How to Redeem"
                    data={
                      data?.payload?.redeem?.onlineRedeemingStep
                        ? data?.payload.redeem?.onlineRedeemingStep
                        : data?.payload.redeem?.offlineRedeemingStep
                        ? data?.payload.redeem?.offlineRedeemingStep
                        : data?.payload?.redeem
                    }
                    showTab={true}
                  />
                </div>
              )}
            <div className="mt-3.5">
              <Term
                heading="Terms & conditions"
                data={data?.payload?.termCondition}
                showTab={false}
              />
            </div>
            <div className="mb-12 mt-3.5">
              <Payment
                heading="Payment summary"
                data={data?.payload}
                purchasedAmount={purchasedAmount}
                selectedAmount={selectedAmount * quantity}
                quantity={quantity}
                totalPayable={totalPayable}
                discountAmount={discountAmount}
                discount={categoryData?.payload[0]?.discountToCustomer}
                totalAmount={totalAmount}
              />
            </div>
            <div className="fixed bottom-2 left-0 flex w-full justify-center">
              <Link href="/our-voucher/payment-success">
                <div className="rounded-full bg-[#244CA1] px-[93px] py-3 font-semibold text-white-0 shadow-lg">
                  Proceed to pay ₹1350
                </div>
              </Link>
            </div>
          </div>
        </DetailsTemplate>
      </div>
    </>
  );
}

export default Voucher;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.id || "";
  const tokenCookie = context.req.cookies.token;

  const firstApiResponse = await fetchWithAuth(
    `${GET_COUPON_BY_ID}/single/brandId?id=${couponId}`,
    tokenCookie,
    context
  );

  const productCode = firstApiResponse?.props?.data?.payload?.productCode;

  const secondApiResponse = await fetchWithAuth(
    `${GET_DISCOUNT_VOUCHER}?brandId=${couponId}&productCode=${encodeURIComponent(
      productCode
    )}`,
    tokenCookie,
    context
  );

  return {
    props: {
      data: firstApiResponse?.props?.data,
      categoryData: secondApiResponse?.props?.data,
    },
  };
}
