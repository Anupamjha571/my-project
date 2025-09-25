import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Loader from '@/components/loader';
import Popup from '@/components/our-voucher-components/brand-voucher-component/popup';
import Payment from '@/components/our-voucher-components/voucher-components/paymentcard';
import Quantity from '@/components/our-voucher-components/voucher-components/quantitycard';
import Term from '@/components/our-voucher-components/voucher-components/term';
import ViewCoupon from '@/components/our-voucher-components/voucher-components/viewcoupon';
import Card from '@/components/our-voucher-components/voucher-components/voucher-card';
import useNewHttp from '@/hooks/useNewHttp';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  BUY_COUPON,
  EASE_BUZZ_PG,
  GET_COUPON_BY_ID,
  GET_DISCOUNT_VOUCHER,
  GET_FLASH_OFF,
} from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import type {
  BuyCouponResponse,
  CategoryItem,
  EasebuzzResponse,
  PgResponse,
  VoucherCardProps,
} from '@/utils/interfaceConstants';

declare global {
  interface Window {
    EasebuzzCheckout: {
      new (key: string, env: any): {
        initiatePayment: (options: {
          access_key: string;
          onResponse: (response: any) => void;
          theme?: string;
        }) => void;
      };
    };
  }
}

function Voucher({ data, categoryData }: VoucherCardProps) {
  const router = useRouter();
  const [cookies] = useCookies(['userId', 'accountId']);
  const [showPopup, setShowPopup] = useState(true);
  const [loader, setLoader] = useState(false);
  const [purchasedAmount, setPurchasedAmount] = useState<number>(0);
  const [redirecting, setRedirecting] = useState(false);

  const [selectedAmount, setSelectedAmount] = useState(
    data?.payload?.multiCoupon?.[0]?.price || 0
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

  const [, , sendBuyCouponReq] = useNewHttp() as [any, any, Function];
  const [, , sendPgCouponReq] = useNewHttp() as [any, any, Function];
  const [, , sendCouponPatch] = useNewHttp() as [any, any, Function];

  const previousAmount = useRef(selectedAmount);
  const prevCouponRef = useRef(appliedCoupon);

  useEffect(() => {
    if (previousAmount.current !== selectedAmount) {
      setShowPopup(true);
    }
    previousAmount.current = selectedAmount;
  }, [selectedAmount]);

  useEffect(() => {
    const prev = prevCouponRef.current;

    const isNewlyApplied =
      appliedCoupon && (!prev || appliedCoupon.code !== prev.code);

    if (isNewlyApplied) {
      setShowPopup(true);
    }

    prevCouponRef.current = appliedCoupon;
  }, [appliedCoupon]);

  useEffect(() => {
    const scriptId = 'easebuzz-sdk';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT!;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const onBuyNowHandler = useCallback(async () => {
    if (!selectedAmount || loader) return;

    setLoader(true);
    const finalAmount = Number(totalPayable.toFixed(0));
    const now = Date.now();
    const {
      expirationDate: expiryDate,
      productCode,
      brandLogo,
      brandId,
      multiCoupon,
    } = data?.payload || {};

    const couponMatch = multiCoupon?.find(
      (ele) => ele?.price === selectedAmount
    );
    const couponId = couponMatch?.couponId;
    const userId = cookies?.userId || cookies?.accountId;

    const body = {
      couponId,
      purchaseDate: now,
      expiryDate,
      quantity,
      price: selectedAmount,
      totalPrice: finalAmount,
      userId,
      productCode,
      brandLogo,
      brandId,
      promocode: appliedCoupon?.code || null,
    };

    let pgBody;

    const getRes = (resData: BuyCouponResponse) => {
      if (resData?.payload) {
        pgBody = {
          userId,
          paymentType: 'COUPON_PAYMENT',
          amount: finalAmount,
          partnerId: '1000',
          sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/payment-success?id=${couponId}&quantity=${quantity}&price=${selectedAmount}&totalPrice=${finalAmount}`,
          fdl: 'https://www.google.com/',
          pgEnable: true,
          myCouponId: resData?.payload?.id,
          couponId: resData?.payload?.couponId,
        };
      }
    };

    await sendBuyCouponReq(BUY_COUPON, 'POST', body, getRes);

    if (!pgBody) {
      setLoader(false);
      return;
    }

    const getRes2 = async (res2: PgResponse) => {
      const pgPayload = res2?.payload;
      if (!pgPayload) {
        setLoader(false);
        return;
      }

      const transactionId = pgPayload?.transactionRefId;
      const myCouponId = pgPayload?.myCouponId || data?.payload?.id;

      if (typeof window.EasebuzzCheckout === 'undefined') {
        toast.error('Payment script not loaded. Please try again.');
        setLoader(false);
        return;
      }

      const easebuzzCheckout = new window.EasebuzzCheckout(
        pgPayload.key,
        process.env.NEXT_PUBLIC_EASEBUZZ_ENV
      );

      easebuzzCheckout.initiatePayment({
        access_key: pgPayload.pgSessionId,
        onResponse: async (response: EasebuzzResponse) => {
          if (
            response?.status === 'success' ||
            response?.status === 'failure'
          ) {
            const patchBody = {
              userId,
              myCouponId,
              transactionId: response?.txnid || transactionId,
            };

            const onPatchRes = () => {
              setLoader(false);
              setRedirecting(true);
              router.push(
                `payment-success?id=${couponId}&quantity=${quantity}&price=${selectedAmount}&totalPrice=${finalAmount}`
              );
            };

            await sendCouponPatch(EASE_BUZZ_PG, 'PATCH', patchBody, onPatchRes);
          } else {
            setLoader(false);
          }
        },
        theme: '#24091',
      });
    };

    await sendPgCouponReq(EASE_BUZZ_PG, 'POST', pgBody, getRes2);
  }, [selectedAmount, quantity, appliedCoupon, data, totalPayable, cookies]);

  if (redirecting) {
    return (
      <div className="z-50 flex h-screen items-center justify-center bg-white-100">
        <div className="text-center">
          <p className="mb-4 text-lg font-medium text-gray-800">
            Redirecting to payment confirmation...
          </p>
          <Loader />
        </div>
      </div>
    );
  }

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
        className=" mt-0 px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        <div className=" size-full bg-gray-50 p-5">
          <Card
            cardName={router?.query?.name}
            data={data?.payload}
            purchasedAmount={purchasedAmount}
            selectedAmount={selectedAmount * quantity}
            quantity={quantity}
          />

          <div className="mt-4 text-center">
            <p className="text-sm text-green-600">{discountToCustomer}% OFF</p>
            <div className="flex items-center justify-center gap-2 text-xl">
              <span className="font-semibold">₹{totalPayable}</span>
              <span className="text-base text-gray-0">
                <del>₹{selectedAmount * quantity}</del>
              </span>
            </div>
            <p className="text-sm text-green-600">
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
            Object.keys(data?.payload?.redeem || {}).length > 0 && (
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

          <div className="mb-16 mt-3.5">
            <Term
              heading="Terms & conditions"
              data={data?.payload?.termCondition}
            />
          </div>
          <div className="fixed inset-x-0 bottom-0  bg-gray-50 px-5 pb-3">
            <button
              onClick={onBuyNowHandler}
              className="mx-auto block w-full rounded-full bg-blue-900 px-16 py-3 font-semibold text-white-0 shadow-lg"
              disabled={loader}
            >
              {loader ? 'Processing...' : `Proceed to Pay ₹${totalPayable}`}
            </button>
          </div>
        </div>
        {loader && (
          <div className="fixed  inset-0 flex  items-center justify-center bg-black-10 opacity-55 ">
            <Loader />
          </div>
        )}
      </DetailsTemplate>
    </>
  );
}

export default Voucher;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.id as string;
  const tokenCookie = context.req.cookies.token;

  const mainApiResponse = await fetchWithAuth(
    `${GET_COUPON_BY_ID}/single/brandId?id=${couponId}`,
    tokenCookie,
    context
  );

  const productCode = mainApiResponse?.props?.data?.payload?.productCode;

  const categoryApiResponse = await fetchWithAuth(
    `${GET_DISCOUNT_VOUCHER}?brandId=${couponId}&productCode=${encodeURIComponent(
      productCode
    )}`,
    tokenCookie,
    context
  );
  const payload = categoryApiResponse?.props?.data?.payload as
    | CategoryItem[]
    | undefined;

  const arr = payload?.map((ele) => ele.discountToCustomer) || [];
  const max = Math.max(...arr);
  const code =
    payload?.find((ele) => ele.discountToCustomer === max)?.code || '';

  const flashApiResponse = await fetchWithAuth(
    `${GET_FLASH_OFF}?code=${encodeURIComponent(
      code
    )}&productCode=${encodeURIComponent(productCode)}`,
    tokenCookie,
    context
  );

  return {
    props: {
      data: mainApiResponse?.props?.data,
      categoryData: categoryApiResponse?.props?.data,
      flashData: flashApiResponse?.props?.data,
    },
  };
}
