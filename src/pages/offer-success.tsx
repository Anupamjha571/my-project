import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import SuccessBadgeSvg from '@/public/success-badge.svg';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { CookieNames } from '@/utils/constants';
import { formatCurrency } from '@/utils/helper';

const OfferSuccess = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const { quantity, price, totalPrice } = router.query;
  return (
    <GlobalTemplate
      meta={null}
      tColor={'#000000'}
      pageTitle={'    '}
      showHeader={true}
    >
      <div className="flex h-[70vh] items-center justify-center">
        <div className="flex flex-col items-center justify-center rounded-3xl p-6 shadow-2xl">
          <Image src={SuccessBadgeSvg} alt="SuccessBadgeSvg" />
          <p className="text-center text-xxs font-normal text-blue-900">
            <span className="text-xl font-semibold">Congratulations</span>{' '}
            <br />
            {/* You have successfully purchased Swiggy voucher */}
            You have successfully purchased voucher
          </p>

          <div className="flex items-center justify-between gap-5 text-gray-0">
            <label className="text-xxs font-normal">Voucher of</label>
            <p className="!m-0 text-base font-bold">
              ₹ {formatCurrency(Number(price))}
            </p>
          </div>
          <div className="flex items-center justify-between gap-5 text-gray-0">
            <label className="text-xxs font-normal">Quantity</label>
            <p className="!m-0 text-base font-bold">x {quantity}</p>
          </div>
          <div className="flex items-center justify-between gap-5 text-gray-0">
            <label className="text-xxs font-normal"> Total</label>
            <p className="!m-0 text-base font-bold">
              ₹ {formatCurrency(Number(totalPrice))}
            </p>
          </div>

          <Button
            className="mt-4 rounded-3xl bg-blue-900 px-4 py-2 text-xxs font-bold text-white-0"
            btnName="Go To My Coupons"
            onClick={() =>
              router.push(
                `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
                  cookies?.userId || cookies?.accountId
                }&token=${cookies?.token}&route=/my-coupons&version=${
                  cookies?.version
                }&refreshToken=${cookies?.refreshToken}&source=${
                  cookies?.source || ''
                }&mobile=${cookies?.mobile || ''}`
              )
            }
            btnType="primary"
            loader={false}
          />
        </div>
      </div>
    </GlobalTemplate>
  );
};

export default OfferSuccess;
