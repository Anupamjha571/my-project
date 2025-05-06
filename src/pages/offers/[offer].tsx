import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

import Button from '@/components/oldButton';
import Loader from '@/components/loader';
import RedeemCard from '@/components/offers-card-components/redeemCard';
import TermsNCondition from '@/components/offers-card-components/terms';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import SwiggyLogoIcon from '@/public/swiggy-icon.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  BUY_COUPON,
  EASE_BUZZ_PG,
  GET_COUPON_BY_ID,
} from '@/utils/APIConstant';
import {
  callFlutterHandlers,
  fetchWithAuth,
  formatCurrency,
} from '@/utils/helper';
import { useCookies } from 'react-cookie';
import { CookieNames } from '@/utils/constants';

const Offer = ({ data }) => {
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [state, setState] = useState({
    counter: 1,
    price: 0,
    totalPrice: 0,
    loader: false,
  });
  const [errorBuyCouponReq, loaderBuyCouponReq, sendBuyCouponReq] =
    useNewHttp();
  const [errorPgCouponReq, loaderPgCouponReq, sendPgCouponReq] = useNewHttp();
  const [errorCouponPatch, loaderCouponPatch, sendCopuponPatch] = useNewHttp();

  useEffect(() => {
    if (!router.isReady) return;
    const sdkModal =
      document.querySelector('iframe[src*="easebuzz"]') ||
      document.querySelector('.easebuzz-checkout-modal');
    if (sdkModal) {
      sdkModal.parentElement?.remove();
    }

    if (window.easebuzzCheckout) {
      window.easebuzzCheckout = null;
    }
  }, [router.isReady]);

  const onCounterIncrement = useCallback(() => {
    if (state.counter < 10) {
      setState((prev) => ({
        ...prev,
        counter: prev.counter + 1,
        totalPrice: prev.totalPrice + prev.price,
      }));
    }
  }, [state]);

  const onCounterDecrement = useCallback(() => {
    if (state.counter > 1) {
      setState((prev) => ({
        ...prev,
        counter: prev.counter - 1,
        totalPrice: prev.totalPrice - prev.price,
      }));
    }
  }, [state]);

  const onPriceChangeHandler = useCallback((price) => {
    setState({
      counter: 1,
      price,
      totalPrice: price,
      loader: false,
    });
  }, []);

  const onBuyNowHandler = useCallback(async () => {
    if (!state.price || state.loader) return;

    setState((prev) => ({ ...prev, loader: true }));

    const currentDateInMilliseconds = new Date().getTime();
    const {
      expirationDate: expiryDate,
      productCode,
      id: myCouponId,
      brandLogo,
      brandId,
    } = data?.payload || {};
    const couponId = data?.payload?.multiCoupon?.filter(
      (ele) => ele?.price === state.price
    );

    const userId = localStorage.getItem('id') || cookies?.userId;
    const body = {
      couponId: couponId?.[0]?.couponId,
      purchaseDate: currentDateInMilliseconds,
      expiryDate,
      quantity: state.totalPrice / state.price,
      price: state.price,
      totalPrice: state.totalPrice,
      userId,
      productCode,
      brandLogo,
      brandId,
    };

    let body2;

    const getRes = (resData) => {
      if (resData?.payload) {
        body2 = {
          userId,
          paymentType: 'COUPON_PAYMENT',
          amount: state.totalPrice,
          partnerId: '1000',
          sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/offer-success?quantity=${
            state.totalPrice / state.price
          }&price=${state.price}&totalPrice=${state.totalPrice}`,
          fdl: 'https://www.google.com/',
          pgEnable: true,
          myCouponId: resData?.payload?.id,
          couponId: resData?.payload?.couponId,
        };
      }
      setState({
        counter: 1,
        price: 0,
        totalPrice: 0,
        loader: true,
      });
    };

    await sendBuyCouponReq?.(BUY_COUPON, 'POST', body, getRes);

    async function getRes2(res2) {
      if (!res2?.payload) return;
      if (window.flutter_inappwebview) {
        callFlutterHandlers({
          link: `/initiate-payment?transactionId=${res2?.payload?.key}&pgOrderId=${res2?.payload?.orderId}&pgSessionId=${res2?.payload?.pgSessionId}&history=${router.pathname}`,
        });
        // router.push(
        //   `/initiate-payment?transactionId=${paymentInitRes?.payload?.key}&pgOrderId=${paymentInitRes?.payload?.orderId}&pgSessionId=${paymentInitRes?.payload?.pgSessionId}&history=${router.pathname}`
        // );
        return;
      }
      const key = res2?.payload?.key;
      const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
      const easebuzzCheckout = new EasebuzzCheckout(key, env);

      const newBody = {
        userId,
        myCouponId: res2?.payload?.myCouponId,
        transactionId: res2?.payload?.transactionRefId,
      };
      const options = {
        access_key: res2?.payload?.pgSessionId,
        onResponse: (response) => {
          if (response?.payload === null) return;

          setState((prev) => ({ ...prev, loader: true }));
          async function getPatchRes(data) {
            setState((prev) => ({ ...prev, loader: true }));
            if (data?.payload === null) {
              toast.success('Coupon bought successfully.');
              router.push(
                `/offer-success?quantity=${
                  state.totalPrice / state.price
                }&price=${state.price}&totalPrice=${state.totalPrice}`
              );
            } else toast.error('Coupon buy failed. Please try again.');
            setState((prev) => ({ ...prev, loader: false }));
          }
          if (response?.status === 'success')
            sendCopuponPatch?.(EASE_BUZZ_PG, 'PATCH', newBody, getPatchRes);
          else {
            setState((prev) => ({ ...prev, loader: false }));
            toast.error('Payment process incomplete. Please try again.');
            router.push('/offers');
          }
        },
        theme: '#24091',
      };
      easebuzzCheckout.initiatePayment(options);
    }

    await sendPgCouponReq?.(EASE_BUZZ_PG, 'POST', body2, getRes2);
  }, [state, data, sendBuyCouponReq, sendPgCouponReq]);

  useEffect(() => {
    if (errorBuyCouponReq || errorPgCouponReq) {
      setState((prev) => ({ ...prev, loader: false }));
      toast.error(errorBuyCouponReq || errorPgCouponReq);
    }
  }, [errorBuyCouponReq, errorPgCouponReq]);

  const { counter, price, totalPrice, loader } = state;
  const { payload } = data || {};

  useEffect(() => {
    if (payload) {
      const selectedPrice = payload?.multiCoupon?.filter(
        (ele) => ele?.price === payload?.price
      );

      setState({
        ...state,
        price: selectedPrice?.[0]?.price,
        totalPrice: selectedPrice?.[0]?.price,
      });
    }
  }, [payload]);

  return (
    <div className='relative'>
      {loader && (
        <div className='absolute left-2/4 flex h-screen items-center'>
          <Loader />
        </div>
      )}

      <div className={`${loader && 'opacity-30'}`}>
        <DetailsTemplate heading='Buy Voucher' className='pb-24'>
          {/* <div className="flex justify-between gap-11 rounded-xl bg-[#E2863D] py-3 px-7 text-white-0">
            <Image src={SwiggyIcon} alt="SwiggyIcon" className="h-24 w-28" />
            <div>
              <h1 className="text-xl font-bold">Flat 2.5% Cashback</h1>
              <h3 className="text-xxs font-medium">Buy E-Voucher & get</h3>
            </div>
          </div> */}

          <div
            className='mt-2 rounded-xl bg-white-0 p-3 shadow-md'
            style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
          >
            <div className='flex items-center gap-8'>
              <div className='flex h-14 w-14 items-center justify-center'>
                <img alt='logo' src={payload?.url || SwiggyLogoIcon} />
              </div>

              <div>
                <h1 className='text-black text-base font-bold'>
                  {payload?.brand}
                </h1>
                <p className='text-xxs font-normal text-gray-g11'>
                  {payload?.description}
                </p>
              </div>
            </div>
            <div className='my-4 border border-dashed border-gray-g12' />
            <div className='text-xxs font-normal text-gray-g11'>
              Choose Amount
            </div>

            <div className='mt-3 flex gap-5 overflow-y-auto'>
              {payload?.multiCoupon?.map((ele, i: number) => (
                <div
                  key={i}
                  className={`flex w-24 cursor-pointer items-center justify-center whitespace-nowrap rounded py-2 px-4 text-xxs font-bold ${
                    price === ele?.price
                      ? 'bg-blue-900 text-white-0'
                      : 'text-black border border-solid border-gray-g7'
                  }`}
                  onClick={() => onPriceChangeHandler(ele?.price)}
                >
                  ₹ {formatCurrency(ele?.price)}
                </div>
              ))}
            </div>
          </div>

          {price ? (
            <>
              <div
                className='mt-2 rounded-xl bg-white-0 p-3 shadow-md'
                style={{ boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.15)' }}
              >
                <h1 className='text-black my-3 text-xs font-semibold'>
                  Select Voucher Quantity
                </h1>

                <div className='flex justify-between rounded-lg border border-solid border-gray-g12 px-5 py-3'>
                  <div className='text-xxs font-bold text-gray-g11'>
                    ₹ {formatCurrency(price)}
                  </div>
                  <div className='flex items-center justify-center gap-3 border-l border-solid border-gray-g12 pl-6'>
                    <div
                      className='flex h-3 w-3 cursor-pointer items-center justify-center rounded-[50px] bg-gray-g7 p-2 text-blue-900'
                      onClick={onCounterDecrement}
                    >
                      -
                    </div>
                    <div className='text-xxs font-bold text-gray-g11'>
                      {counter}
                    </div>
                    <div
                      className='flex h-3 w-3 cursor-pointer items-center justify-center rounded-[50px] bg-gray-g7 p-2 text-blue-900'
                      onClick={onCounterIncrement}
                    >
                      +
                    </div>
                  </div>
                </div>

                <h1 className='text-black mt-3 text-center text-sm font-bold'>
                  ₹ {formatCurrency(totalPrice)}
                </h1>
              </div>
            </>
          ) : (
            ''
          )}

          <RedeemCard data={payload?.redeem?.points} />
          {price ? <TermsNCondition data={payload?.termCondition} /> : ''}
          <Button
            disabled={!price}
            type='submit'
            ctaText='Buy Now'
            id='ebz-checkout-btn'
            onClick={onBuyNowHandler}
          />
        </DetailsTemplate>
      </div>
    </div>
  );
};

export default Offer;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.offer || '';
  const tokenCookie = context.req.cookies.token;

  return fetchWithAuth(`${GET_COUPON_BY_ID}/${couponId}`, tokenCookie, context);
}
