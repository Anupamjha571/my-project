import type { GetServerSidePropsContext } from 'next';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useCookies } from 'react-cookie';
import { toast } from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import CouponButton from '@/components/dynamic-layout/button';
import Loader from '@/components/loader';
import RedeemCard from '@/components/offers-card-components/redeemCard';
import TermsNCondition from '@/components/offers-card-components/terms';
import { useFetch } from '@/hooks/useFetch';
import useEasebuzzLoadScript from '@/hooks/useLoadScript';
import useNewHttp from '@/hooks/useNewHttp';
import animationData from '@/public/animations/offer.json';
import CopyIcon from '@/public/copy-icon.svg';
import OfferIcon from '@/public/offerIcon.svg';
import SuccessCheck from '@/public/success-check.svg';
import SwiggyLogoIcon from '@/public/swiggy-icon.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  BUY_COUPON,
  EASE_BUZZ_PG,
  GET_COUPON_BY_ID,
  GET_COUPONS_DISCOUNT,
  GET_COUPONS_OFFERS,
} from '@/utils/APIConstant';
import { CookieNames, META_TITLE } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import {
  callFlutterHandlers,
  fetchWithAuth,
  flutterPaymentHandlers,
  formatCurrency,
} from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const MyLottieAnimation = dynamic(
  () => import('@/components/lottieAnimation'),
  { ssr: false }
);

interface CouponSelection {
  id: string;
  description: string;
  name: string;
  code: string;
  discount?: number;
  discountToCustomer?: number;
  status?: string;
  autoApply: boolean;
}

const CouponSuccessScreen = ({
  appliedCoupon,
  setIsCouponApplied,
  price,
}: {
  appliedCoupon: CouponSelection | null;
  price: number;
  setIsCouponApplied: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const time = setTimeout(() => {
      setShow(true);
    }, 0);
    return () => clearTimeout(time);
  }, []);

  return (
    <div
      className={` absolute left-0 top-0 z-50 flex size-full items-center justify-center ${
        show ? 'bg-gray-0/30' : ''
      }`}
    >
      <div
        className={`bg-white-0 ${
          show ? 'scale-100' : 'scale-0'
        } delay-400 relative flex w-3/4 flex-col items-center justify-center rounded-lg p-6 transition-all ease-linear`}
      >
        <div className="absolute left-0 top-0 z-0 size-full">
          <MyLottieAnimation height="100%" animationData={animationData} />
        </div>
        <div className="z-10 flex flex-col items-center justify-center gap-5">
          <Image src={SuccessCheck} alt="success" className="size-16" />
          <div className="flex flex-col items-center gap-5">
            <header className="text-gray-g4 text-sm opacity-60">
              {` "${appliedCoupon?.code}" applied`}
            </header>
            <header className="text-center text-base font-medium">
              You saved Rs{' '}
              {Math.round((price * appliedCoupon?.discountToCustomer) / 100)}{' '}
              with this promocode
            </header>
          </div>
          <CouponButton
            btnName="Wahoo! Thanks"
            btnType="primary"
            className="!w-full !p-3 !text-sm"
            onClick={() => {
              setTimeout(() => setIsCouponApplied(false), 400);
              setShow(false);
            }}
          />
        </div>
      </div>
    </div>
  );
};

const PaymentSummary = ({
  appliedCoupon,
  state,
  calculateDiscount,
}: {
  appliedCoupon: CouponSelection | null;
  state: {
    counter: number;
    price: number;
    totalPrice: number;
    loader: boolean;
  };
  calculateDiscount: number;
}) => {
  const currentCountPrice = state.counter * state.price;

  return (
    <div className="mt-3 flex flex-col gap-4 rounded-xl bg-white-0 p-3">
      <header className="text-sm font-medium text-custom-b2">
        Payment summary
      </header>
      <div className="divide-y divide-[#BDBDBD/60] text-xs text-black-10">
        <div className="flex flex-col">
          <div className="flex justify-between pb-2.5">
            <header className="">Total amount</header>
            <header>₹{currentCountPrice}</header>
          </div>
          {appliedCoupon && (
            <div className="flex justify-between pb-2.5">
              <header className="">Discount({appliedCoupon?.code})</header>
              <header className="text-[#2CA33E]">
                -₹{(currentCountPrice - calculateDiscount).toFixed(0)}
              </header>
            </div>
          )}
        </div>
        <div className="flex justify-between py-2.5 font-medium text-black-10">
          <header className="">Total payable</header>
          <header className="text-black-10">
            ₹{calculateDiscount.toFixed(0)}
          </header>
        </div>
      </div>
    </div>
  );
};
const CouponSelection = ({
  offersList,
  selectedCoupon,
  appliedCoupon,
  setAppliedCoupon,
  pageData,
}: {
  offersList: CouponSelection[];
  selectedCoupon: CouponSelection | null;
  appliedCoupon: CouponSelection | null;
  setAppliedCoupon: React.Dispatch<
    React.SetStateAction<CouponSelection | null>
  >;
  pageData: any;
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [showAllCoupon, setShowAllCoupon] = useState(false);
  const [cookies] = useCookies(['token']);
  useEffect(() => {
    if (!showAllCoupon) {
      setCouponError('');
      setCouponCode('');
    }
  }, [showAllCoupon]);
  const getCouponDiscount = async (code: string) => {
    if (!code) return;
    try {
      const url = attachParams(GET_COUPONS_DISCOUNT, {
        code,
        productCode: pageData?.payload?.productCode || '',
      });
      const res = await FetchApi(url?.href, 'GET', {
        Authorization: `Bearer ${cookies?.token}`,
      });

      if (res?.payload) {
        setAppliedCoupon(res?.payload);
        setShowAllCoupon(false);
      } else if (res?.errorMessage) {
        setCouponError(res?.errorMessage);
      }
    } catch (error) {}
  };

  return (
    <div className="mt-3 rounded-xl bg-white-0 p-3">
      <div className="mb-4 flex justify-between">
        <header className="text-sm font-medium text-custom-b2">Coupons</header>
        <CouponButton
          btnName="View all coupons"
          btnType="default"
          className="w-fit"
          onClick={() => setShowAllCoupon(true)}
        />
      </div>
      <div className="flex justify-between gap-2.5">
        <div className="flex justify-between gap-2.5">
          <Image src={OfferIcon} alt="offer" className="h-fit" />
          <div className="flex w-fit max-w-full flex-col gap-2">
            <div className="flex items-center gap-2">
              <header className="text-xs tracking-[-0.12px]">
                "{appliedCoupon?.code || selectedCoupon?.code}"
              </header>
              {appliedCoupon && (
                <Image src={SuccessCheck} alt="check" height={15} width={16} />
              )}
            </div>
            <header className="text-xxs text-custom-g3">
              {appliedCoupon?.description || selectedCoupon?.description}
            </header>
          </div>
        </div>
        <CouponButton
          btnName={appliedCoupon ? 'Remove' : 'Apply'}
          btnType="secondary"
          className={`h-fit border !py-1 ${
            appliedCoupon
              ? 'border-[#CE4141] !text-[#CE4141]'
              : 'border-blue-900'
          } `}
          onClick={() => {
            if (appliedCoupon) {
              setAppliedCoupon(null);
            } else {
              setAppliedCoupon(selectedCoupon);
            }
          }}
        />
      </div>

      {showAllCoupon && (
        <div className="absolute left-0 top-0 z-50 h-screen w-full bg-black-10 bg-opacity-50">
          <div className="fixed bottom-0 left-0 w-full">
            <BottomSheet
              heading={'Coupons'}
              toggleSupplierModal={() => setShowAllCoupon(false)}
            >
              <div className="flex max-h-[70vh] min-h-[50vh] flex-col  gap-4 p-4">
                <div className="flex flex-col">
                  <div
                    className={`${
                      couponError ? 'border border-red-100' : ''
                    } flex items-center gap-1 rounded-md bg-gray-c2`}
                  >
                    <input
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target?.value?.trim());
                        setCouponError('');
                      }}
                      type="text"
                      placeholder="Have a coupon code? Type here"
                      className="w-full rounded-md bg-gray-c2 px-4 py-3 text-sm font-medium text-black-10 outline-none placeholder:font-light placeholder:text-gray-0"
                    />
                    <CouponButton
                      btnName="Apply"
                      btnType="default"
                      type="submit"
                      disabled={!!couponError}
                      className={`!h-full !border-none !bg-gray-c2 px-4 text-sm ${
                        !!couponCode.trim() && !couponError
                          ? '!text-blue-950'
                          : ''
                      }`}
                      onClick={() => getCouponDiscount(couponCode.trim())}
                    />
                  </div>
                  {couponError && (
                    <header className="text-xxs text-red-100">
                      {couponError}
                    </header>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  {offersList &&
                    offersList?.map((off) => (
                      <div
                        onClick={() => {
                          if (off?.id === appliedCoupon?.id) return;
                          setAppliedCoupon(off);
                          setShowAllCoupon(false);
                        }}
                        key={off?.id}
                        className="flex items-center justify-between gap-2.5 rounded-lg bg-gray-c2 p-3"
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          <Image
                            src={OfferIcon}
                            alt="offer"
                            className="h-fit"
                          />
                          <div className="flex w-fit max-w-full flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <header className="text-xs tracking-[-0.12px]">
                                "{off?.code}"
                              </header>
                              {appliedCoupon && (
                                <Image
                                  src={SuccessCheck}
                                  alt="check"
                                  height={15}
                                  width={16}
                                />
                              )}
                            </div>
                            <header className="text-xxs text-custom-g3">
                              {off?.description}
                            </header>
                          </div>
                        </div>
                        <div
                          className={`flex size-5 items-center justify-center rounded-full border ${
                            off?.id === appliedCoupon?.id
                              ? 'border-blue-950'
                              : 'border-gray-0'
                          } `}
                        >
                          {off?.id === appliedCoupon?.id && (
                            <div className="size-3 rounded-full bg-blue-950" />
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </div>
  );
};

const VoucherDetails = ({
  payload,
}: {
  payload: {
    url?: string;
    brandLogo?: string;
    brand: string;
    description: string;
    multiCoupon?: { price: number }[];
    productCode: string;
  };
}) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        {isLoading && (
          <div className="skeleton absolute inset-0 min-h-40 overflow-hidden rounded" />
        )}
        <Image
          src={payload?.url || payload?.brandLogo || SwiggyLogoIcon}
          alt="logo"
          height={0}
          width={0}
          sizes="100vw"
          className="w-full"
          onLoad={() => setIsLoading(false)}
        />
      </div>
      <div
        className="flex items-center justify-between rounded-lg bg-white-0 p-4"
        onClick={() => {
          navigator.clipboard.writeText(payload?.productCode);
          toast.success('Offer code copied to clipboard');
        }}
      >
        <header className="font-extralight text-black-10/70">
          {payload?.productCode}
        </header>
        <Image src={CopyIcon} alt="copy" />
      </div>
    </div>
  );
};

const CouponCardDetails = ({
  payload,
  price,
  onPriceChangeHandler,
}: {
  price: number;
  onPriceChangeHandler: (price: number) => void;
  payload: {
    url?: string;
    brand: string;
    description: string;
    multiCoupon?: { price: number }[];
  };
}) => {
  const firstRef = useRef(null);
  const thirdRef = useRef(null);
  useEffect(() => {
    if (firstRef.current && thirdRef.current) {
      const firstHeight = firstRef?.current?.offsetHeight;
      const thirdHeight = thirdRef?.current?.offsetHeight;
      const maxHeight = Math.max(firstHeight, thirdHeight);
      firstRef.current.style.height = `${maxHeight}px`;
      thirdRef.current.style.height = `${maxHeight}px`;
    }
  }, []);
  return (
    <div className="relative mt-2 flex h-fit flex-col items-stretch gap-3 rounded-xl bg-white-0 p-3">
      <div className="absolute -left-2 top-1/2 size-4 -translate-y-1/2 rounded-full bg-[#F7F7F7]" />
      <div className="absolute -right-2 top-1/2 size-4 -translate-y-1/2 rounded-full bg-[#F7F7F7]" />

      <div ref={firstRef} className="flex items-center gap-8">
        <div className="flex size-14 items-center justify-center">
          <img alt="logo" src={payload?.url || SwiggyLogoIcon} />
        </div>

        <div className="">
          <h1 className="text-black text-base font-medium tracking-[-0.16px]">
            {payload?.brand}
          </h1>
          <p className="text-gray-g11 text-xxs font-normal opacity-70">
            {payload?.description}
          </p>
        </div>
      </div>
      <div className="border-gray-g12 border-t border-dashed" />
      <div ref={thirdRef} className=" flex flex-col gap-3 ">
        <div className="text-gray-g11 text-xxs font-normal">Choose Amount</div>
        <div className="divide-gray-g7 border-gray-g7 flex h-fit divide-x overflow-hidden rounded border border-solid">
          {payload?.multiCoupon &&
            payload?.multiCoupon?.map((ele, i: number) => (
              <div
                key={i}
                className={`flex h-7 flex-1 cursor-pointer items-center justify-center whitespace-nowrap px-4 py-3 text-xxs font-bold ${
                  price === ele?.price
                    ? 'bg-blue-900 text-white-0'
                    : 'text-black-10 '
                }`}
                onClick={() => {
                  onPriceChangeHandler(ele?.price);
                }}
              >
                ₹ {formatCurrency(ele?.price)}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
const VoucherCounter = ({
  counter,
  totalPrice,
  onCounterDecrement,
  onCounterIncrement,
}: {
  counter: number;
  totalPrice: number;
  onCounterDecrement: () => void;
  onCounterIncrement: () => void;
}) => {
  return (
    <>
      <div className="mt-3 flex flex-col gap-4 rounded-xl bg-white-0 p-4">
        <h1 className="text-black text-sm font-medium tracking-[-0.14px]">
          Select Voucher Quantity
        </h1>

        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <header className="text-gray-g11 text-xs font-medium tracking-[-0.12px]">
              ₹ {formatCurrency(totalPrice)}
            </header>
            <header className="text-xxs font-normal tracking-[-0.1px] text-[#1C1B1F] opacity-70">
              {counter} vouchers
            </header>
          </div>
          <div className="flex w-28 items-center justify-between ">
            <div
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-[#EDF2FF] p-2 text-blue-900"
              onClick={onCounterDecrement}
            >
              -
            </div>
            <div className="text-gray-g11 text-xxs font-bold">{counter}</div>
            <div
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-[#EDF2FF] p-2 text-blue-900"
              onClick={onCounterIncrement}
            >
              +
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
const Offer = ({ data }) => {
  const { payload } = data || {};
  const [cookies] = useCookies(CookieNames);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState<CouponSelection | null>(
    null
  );
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  const getOffersList = async (data: {
    payload: {
      brandId: string;
      id: string;
      productCode: string;
      categoryId?: string | null;
    };
  }) => {
    if (!data) return;
    const url = attachParams(GET_COUPONS_OFFERS, {
      brandId: data?.payload?.brandId || '',
      productCode: data?.payload?.productCode || '',
      categoryId: data?.payload?.categoryId || null,
    });
    const res = await FetchApi(url?.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    return res;
  };

  const {
    data: offersList,
    isLoading: isOffersListLoading,
    isFetching: isOffersListFetching,
  } = useFetch({
    name: ['getOffersList', data],
    fn: () => getOffersList(data),
    enabled: !payload?.redeemable,
  });

  useEffect(() => {
    if (!offersList?.payload) return;
    const autoApplyCoupon = offersList?.payload
      ?.filter((ele) => ele?.autoApply)
      ?.reduce((acc, curr) => {
        if (curr?.discountToCustomer && !acc) {
          acc = curr;
        } else if (curr?.discountToCustomer > acc?.discountToCustomer) {
          acc = curr;
        }
        return acc;
      }, null);
    setSelectedCoupon(autoApplyCoupon);
    setAppliedCoupon(autoApplyCoupon);
  }, [offersList]);

  useEffect(() => {
    if (appliedCoupon) {
      setIsCouponApplied(true);
    }
  }, [appliedCoupon]);

  const getCouponDiscount = async (
    data: {
      code: string | null;
      productCode: string;
    } | null,
    pageData: { payload: { productCode: string } }
  ) => {
    if (!data) return;
    const url = attachParams(GET_COUPONS_DISCOUNT, {
      code: data?.code || '',
      productCode: pageData?.payload?.productCode || '',
    });
    const res = await FetchApi(url?.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
    });
    setAppliedCoupon(res?.payload);
    return res;
  };

  const { data: discountCoupon, refetch } = useFetch({
    name: ['discountCoupon', appliedCoupon],
    fn: () => getCouponDiscount(appliedCoupon, data),
  });

  const router = useRouter();
  useEasebuzzLoadScript(process.env.NEXT_PUBLIC_EASEBUZZ_PG_SCRIPT);
  const [state, setState] = useState({
    counter: 1,
    price: 0,
    totalPrice: 0,
    loader: false,
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [errorBuyCouponReq, errorBuyCouponLoading, sendBuyCouponReq] =
    useNewHttp();
  const [errorPgCouponReq, errorPgCouponLoading, sendPgCouponReq] =
    useNewHttp();
  const [errorCouponPatch, errorCouponLoading, sendCopuponPatch] = useNewHttp();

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
    setState((prev) => {
      const maxLimit =
        payload?.maxRedemption !== 0 ? payload?.maxRedemption : 10;

      if (prev.counter < maxLimit) {
        const newCounter = prev.counter + 1;
        return {
          ...prev,
          counter: newCounter,
          totalPrice: prev.price * newCounter,
        };
      }
      toast.error('You can not add more coupons');

      return prev;
    });
  }, [payload?.maxRedemption]);

  const onCounterDecrement = useCallback(() => {
    if (state.counter > 1) {
      setState((prev) => ({
        ...prev,
        counter: prev.counter - 1,
        totalPrice: prev.price * (prev.counter - 1),
      }));
    }
  }, [state, appliedCoupon]);

  const onPriceChangeHandler = useCallback((price) => {
    setState({
      counter: 1,
      price,
      totalPrice: price,
      loader: false,
    });
  }, []);

  const calculateDiscount = useMemo(() => {
    const price = state.price * state.counter;
    if (!appliedCoupon) return price;
    const calculatedPrice =
      price - (price * (appliedCoupon?.discountToCustomer || 0)) / 100;
    return calculatedPrice;
  }, [appliedCoupon, state]);

  const onBuyNowHandler = useCallback(async () => {
    if (!state.price || state.loader) return;

    setState((prev) => ({ ...prev, loader: true }));
    const totalPrice = Number(calculateDiscount.toFixed(0));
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

    const userId = cookies?.userId || cookies?.accountId;
    const body = {
      couponId: couponId?.[0]?.couponId,
      purchaseDate: currentDateInMilliseconds,
      expiryDate,
      quantity: state.totalPrice / state.price,
      price: state.price,
      totalPrice,
      userId,
      productCode,
      brandLogo,
      brandId,
      promocode: discountCoupon?.payload?.code || null,
    };
    let body2;

    const getRes = (resData) => {
      if (resData?.payload) {
        body2 = {
          userId,
          paymentType: 'COUPON_PAYMENT',
          amount: totalPrice,
          partnerId: '1000',
          sdl: `${process.env.NEXT_PUBLIC_MERCHANT}/offer-success?quantity=${state.counter}&price=${state.price}&totalPrice=${totalPrice}`,
          fdl: 'https://www.google.com/',
          pgEnable: true,
          myCouponId: resData?.payload?.id,
          couponId: resData?.payload?.couponId,
        };
        setState({
          counter: 1,
          price: 0,
          totalPrice: 0,
          loader: true,
        });
      }
    };

    await sendBuyCouponReq?.(BUY_COUPON, 'POST', body, getRes);

    async function getRes2(res2) {
      if (!res2?.payload) return;
      if (window.flutter_inappwebview) {
        if (cookies.source) {
          const res = await flutterPaymentHandlers(res2);
          if (res?.success) {
            const newBody = {
              userId,
              myCouponId: res2?.payload?.myCouponId,
              transactionId: res2?.payload?.transactionRefId,
            };
            sendCopuponPatch?.(EASE_BUZZ_PG, 'PATCH', newBody, getPatchRes);
          } else {
            // setState((prev) => ({ ...prev, loader: false }));
            toast.error('Payment process incomplete. Please try again.');
            router.push('/offers');
          }
          return;
        }
        const data = await callFlutterHandlers({
          link: `/initiate-payment?transactionId=${res2?.payload?.key}&pgOrderId=${res2?.payload?.orderId}&pgSessionId=${res2?.payload?.pgSessionId}&history=${router.pathname}`,
        });
        setState((prev) => ({ ...prev, loader: false }));
        return;
      }
      const key = res2?.payload?.key;
      const env = process.env.NEXT_PUBLIC_EASEBUZZ_ENV;
      const easebuzzCheckout = new EasebuzzCheckout(key, env);

      const newBody = {
        userId,
        myCouponId: res2?.payload?.myCouponId || data?.id,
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
                `/offer-success?quantity=${state.counter}&price=${state.price}&totalPrice=${totalPrice}`
              );
            } else toast.error('Coupon buy failed. Please try again.');
            setState((prev) => ({ ...prev, loader: false }));
          }
          if (response?.status === 'success')
            sendCopuponPatch?.(EASE_BUZZ_PG, 'PATCH', newBody, getPatchRes);
          else {
            setState((prev) => ({ ...prev, loader: false }));
            toast.error('Payment process incomplete. Please try again.');
            router.push(`/offers/${router.query?.offer}`);
          }
        },
        theme: '#24091',
      };
      easebuzzCheckout.initiatePayment(options);
    }

    if (body2) await sendPgCouponReq?.(EASE_BUZZ_PG, 'POST', body2, getRes2);
  }, [state, data, sendBuyCouponReq, sendPgCouponReq]);

  useEffect(() => {
    if (errorBuyCouponReq || errorPgCouponReq) {
      setState((prev) => ({ ...prev, loader: false }));
      toast.error(errorBuyCouponReq || errorPgCouponReq);
    }
  }, [errorBuyCouponReq, errorPgCouponReq]);

  const { counter, price, totalPrice, loader } = state;

  useEffect(() => {
    if (
      payload?.status === 'MAX_REDEEMED' ||
      payload?.status === 'OUT_OF_STOCK'
    ) {
      setErrorMsg(payload?.error);
    } else setErrorMsg('');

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

  useEffect(() => {
    if (price) {
      refetch();
    }
  }, [price]);

  return (
    <div className="relative">
      <Head>
        <title>{META_TITLE.OFFER_DETAILS}</title>
      </Head>
      {loader && (
        <div className="absolute left-2/4 flex h-screen items-center">
          <Loader />
        </div>
      )}

      <div className={`${loader && 'opacity-30'}`}>
        <DetailsTemplate
          heading={
            payload?.redeemable ? `${payload?.brand} Voucher` : 'Buy Voucher'
          }
          className="!bg-custom-g1 !pb-72"
          childrenClass="!overflow-auto bg-custom-g1"
        >
          {/* <div className="flex justify-between gap-11 rounded-xl bg-[#E2863D] py-3 px-7 text-white-0">
            <Image src={SwiggyIcon} alt="SwiggyIcon" className="h-24 w-28" />
            <div>
              <h1 className="text-xl font-bold">Flat 2.5% Cashback</h1>
              <h3 className="text-xxs font-medium">Buy E-Voucher & get</h3>
            </div>
          </div> */}
          {!payload?.redeemable ? (
            <CouponCardDetails
              onPriceChangeHandler={onPriceChangeHandler}
              payload={payload}
              price={price}
            />
          ) : (
            <VoucherDetails payload={payload} />
          )}

          {!!price && !payload?.redeemable && (
            <VoucherCounter
              counter={counter}
              onCounterDecrement={onCounterDecrement}
              onCounterIncrement={onCounterIncrement}
              totalPrice={totalPrice}
            />
          )}

          {!!price && offersList?.payload?.length > 0 && (
            <CouponSelection
              offersList={offersList?.payload || []}
              selectedCoupon={selectedCoupon}
              appliedCoupon={appliedCoupon}
              setAppliedCoupon={setAppliedCoupon}
              pageData={data}
            />
          )}
          {!payload?.redeemable && (
            <PaymentSummary
              appliedCoupon={appliedCoupon}
              state={state}
              calculateDiscount={calculateDiscount}
            />
          )}
          {!payload?.redeem?.offlineRedeemingStep?.points?.length &&
          !payload?.redeem?.onlineRedeemingStep?.points?.length ? (
            <RedeemCard data={payload?.redeem?.points} />
          ) : (
            ''
          )}
          <RedeemCard
            data={payload?.redeem?.offlineRedeemingStep?.points}
            title={'How to redeem offline'}
          />
          <RedeemCard
            data={payload?.redeem?.onlineRedeemingStep?.points}
            title={'How to redeem online'}
          />
          {price ? <TermsNCondition data={payload?.termCondition} /> : ''}
          {payload?.redeemable ? (
            <Link
              href={payload?.targetUrl || ''}
              target="_blank"
              rel="noreferrer"
              className="fixed inset-x-0 bottom-3 m-auto w-11/12 rounded-full bg-blue-100 p-4 text-center text-white-0"
            >
              Redeem
            </Link>
          ) : (
            <div className="fixed bottom-0 left-0 z-50 w-full bg-white-0 p-4 shadow-[3px_-7px_5px_0px_rgba(238,230,230,0.75)]">
              <p className="mb-2 text-xs text-red-600" role="alert">
                {errorMsg}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <header className="text-gray-g4 text-xs">To Pay</header>
                  <header className="text-xl">
                    ₹ {calculateDiscount.toFixed(0)}
                  </header>
                </div>
                <CouponButton
                  btnType="primary"
                  btnName="Proceed to pay"
                  type="submit"
                  disabled={!price}
                  id="ebz-checkout-btn"
                  onClick={() => {
                    if (!errorMsg) onBuyNowHandler();
                  }}
                  className={`!h-fit !px-6 !py-2 !text-base ${
                    errorMsg ? 'bg-gray-0' : ''
                  }`}
                />
              </div>
            </div>
          )}
        </DetailsTemplate>
      </div>
      {isCouponApplied && (
        <CouponSuccessScreen
          appliedCoupon={appliedCoupon}
          setIsCouponApplied={setIsCouponApplied}
          price={price}
        />
      )}
    </div>
  );
};

export default Offer;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.offer || '';
  const tokenCookie = context.req.cookies.token;

  return fetchWithAuth(`${GET_COUPON_BY_ID}/${couponId}`, tokenCookie, context);
}
