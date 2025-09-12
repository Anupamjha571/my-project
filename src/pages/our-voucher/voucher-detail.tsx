import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import Popup from '@/components/our-voucher-components/brand-voucher-component/popup';
import Payment from '@/components/our-voucher-components/swiggy-voucher-components/paymentcard';
import Quantity from '@/components/our-voucher-components/swiggy-voucher-components/quantitycard';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
import ViewCoupon from '@/components/our-voucher-components/swiggy-voucher-components/viewcoupon';
import Card from '@/components/our-voucher-components/swiggy-voucher-components/voucher-card';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  EASE_BUZZ_PG,
  GET_COUPON_BY_ID,
  GET_DISCOUNT_VOUCHER,
  GET_FLASH_OFF,
} from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';

function Voucher({ data, categoryData, flashData }) {
  const router = useRouter();
  const [showPopup, setShowPopup] = useState(true);
  const [loader, setLoader] = useState(false);
  const [purchasedAmount, setPurchasedAmount] = useState();
  const [errorGetProducts, loaderGetProducts, sendGetProducts] = useNewHttp();

  const [selectedAmount, setSelectedAmount] = useState(
    data?.payload?.multiCoupon[0].price || 0
  );

  const [quantity, setQuantity] = useState(1);
  const [appliedCoupon, setAppliedCoupon] = useState(
    categoryData?.payload?.[1] || categoryData?.payload?.[0]
  );
  const [selectedCoupon, setSelectedCoupon] = useState(
    categoryData?.payload?.[0] || null
  );
  const offersList = categoryData?.payload || [];

  const discountToCustomer = appliedCoupon?.discountToCustomer || 0;
  const totalAmount = selectedAmount * quantity;
  const discountAmount = Math.round((totalAmount * discountToCustomer) / 100);
  const totalPayable = totalAmount - discountAmount;

  // Payment page

  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handlePayment = () => {
    const key = categoryData?.payload?.id;
    const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;

    if (!key || !env) {
      toast.error('Payment configuration missing.');
      return;
    }

    if (
      typeof window === 'undefined' ||
      typeof window.EasebuzzCheckout !== 'function'
    ) {
      toast.error('Payment gateway is not ready. Please try again later.');
      return;
    }

    setLoader(true);

    const easebuzzCheckout = new window.EasebuzzCheckout(key, env);

    const newBody = {
      userId: data?.payload?.userId,
      myCouponId: data?.payload?.id,
      transactionId: flashData?.payload?.transactionRefId,
    };

    const options = {
      access_key: flashData?.payload?.pgSessionId,
      onResponse: (response) => {
        if (!response) {
          toast.error('No response from payment gateway.');
          setLoader(false);
          return;
        }

        const getPatchRes = async (patchData) => {
          if (patchData?.payload === null) {
            toast.success('Coupon bought successfully.');
            router.push(
              `/offer-success?quantity=${quantity}&price=${selectedAmount}&totalPrice=${totalPayable}`
            );
          } else {
            toast.error('Coupon buy failed. Please try again.');
          }
          setLoader(false);
        };

        if (response?.status === 'success') {
          sendGetProducts(EASE_BUZZ_PG, 'PATCH', newBody, getPatchRes);
        } else {
          toast.error('Payment process incomplete. Please try again.');
          setLoader(false);
          router.push(`/offers/${router.query?.offer}`);
        }
      },
      theme: '#24091',
    };

    easebuzzCheckout.initiatePayment(options);
  };

  return (
    <>
      {showPopup && (
        <Popup
          onClose={() => setShowPopup(false)}
          appliedCoupon={appliedCoupon}
        >
          <p className="mt-2 text-lg">
            Saved ₹{discountAmount} with this coupon
          </p>
        </Popup>
      )}

      <DetailsTemplate
        heading={`${router?.query?.name} Voucher`}
        className="mt-0 px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        <div className="size-full bg-[#F7F7F7] p-5">
          <Card
            cardName={router?.query?.name}
            data={data?.payload}
            purchasedAmount={purchasedAmount}
            selectedAmount={selectedAmount * quantity}
            quantity={quantity}
          />

          <div className="mt-4 text-center">
            <p className="text-[14px] text-green-600">
              {discountToCustomer}% OFF
            </p>
            <div className="flex items-center justify-center gap-2 text-[20px]">
              <span className="font-semibold">₹{totalPayable}</span>
              <span className="text-[16px] text-gray-0">
                <del>{selectedAmount * quantity}</del>
              </span>
            </div>
            <p className="text-[14px] text-green-600">
              You saved ₹{discountAmount}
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
                    data?.payload?.redeem?.onlineRedeemingStep ||
                    data?.payload?.redeem?.offlineRedeemingStep ||
                    data?.payload?.redeem
                  }
                />
              </div>
            )}

          <ViewCoupon
            offersList={offersList}
            selectedCoupon={selectedCoupon}
            setSelectedCoupon={setSelectedCoupon}
            appliedCoupon={appliedCoupon}
            setAppliedCoupon={setAppliedCoupon}
            pageData={data}
          />

          <div className="mt-3.5">
            <Payment
              heading="Payment summary"
              data={data?.payload}
              purchasedAmount={purchasedAmount}
              selectedAmount={selectedAmount * quantity}
              quantity={quantity}
              totalPayable={totalPayable}
              discountAmount={discountAmount}
              discount={discountToCustomer}
              totalAmount={totalAmount}
            />
          </div>

          <div className="mb-12 mt-3.5">
            <Term
              heading="Terms & conditions"
              data={data?.payload?.termCondition}
            />
          </div>

          <button
            className="fixed inset-x-0 bottom-0 w-full rounded-full bg-[#244CA1] px-4 py-3 font-semibold text-white-0 shadow-lg"
            onClick={handlePayment}
            disabled={loader}
          >
            {loader ? 'Processing...' : `Proceed to Pay ₹${totalPayable}`}
          </button>
        </div>
      </DetailsTemplate>
    </>
  );
}

export default Voucher;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.id as string;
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

  const arr = secondApiResponse?.props?.data?.payload?.map(
    (ele) => ele?.discountToCustomer
  );
  const max = Math.max(...arr);
  const code = secondApiResponse?.props?.data?.payload?.find(
    (ele) => ele?.discountToCustomer === max
  )?.code;

  const thirdApiResponse = await fetchWithAuth(
    `${GET_FLASH_OFF}?code=${encodeURIComponent(
      code
    )}&productCode=${encodeURIComponent(productCode)}`,
    tokenCookie,
    context
  );

  return {
    props: {
      data: firstApiResponse?.props?.data,
      categoryData: secondApiResponse?.props?.data,
      flashData: thirdApiResponse?.props?.data,
    },
  };
}
