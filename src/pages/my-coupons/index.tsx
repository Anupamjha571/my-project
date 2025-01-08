import { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import moment from 'moment';

import SearchInput from '@/components/searchInput';
import SwiggyLogo from '@/public/swiggy-icon.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  capitalize,
  fetchWithAuth,
  formatCurrency,
  getStatusColorFromConstant,
} from '@/utils/helper';
import { ALL_MY_COUPON } from '@/utils/APIConstant';
import Link from 'next/link';

interface MyCouponsProps {
  data: {
    payload: Array<any>;
  };
}

interface CardProps {
  ele: {
    id: string;
    purchaseDate: string;
    status: string;
    code: string;
    brandLogo: string;
    price: number;
    quantity: number;
    totalPrice: number;
  };
}

const Card: React.FC<CardProps> = (ele) => {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="px-4 text-xs font-medium text-gray-0">
          Order Number:
          <br />
          <span className="text-xxs font-semibold text-black">
            {ele?.ele?.id}
          </span>
        </div>
        <div className="flex gap-2 justify-center items-center">
          <div>
            <label className="text-xxs font-medium text-gray-0">
              Date of issue
            </label>
            <h6 className="text-xxs font-semibold text-black">
              {moment(ele?.ele?.purchaseDate).format('DD/MM/YYYY')}
            </h6>
          </div>
          <h6
            className={`text-xxs font-semibold text-black border border-black rounded p-1 ${getStatusColorFromConstant(
              capitalize(ele?.ele?.status || '')
            )}`}
          >
            {ele?.ele?.status ? capitalize(ele?.ele?.status) : ''}
          </h6>
        </div>
      </div>
      <h1 className="px-4 text-xl font-bold tracking-[0.2px] text-gray-g11">
        {ele?.ele?.code}
      </h1>
      <div className="mx-4 my-2 border border-solid border-black"></div>
      <div className="mt-4 flex justify-between px-4">
        <div className="h-14 w-16">
          <img src={ele?.ele?.brandLogo || SwiggyLogo} alt="couponUrl" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <label className="text-xxs font-medium text-gray-0">Value</label>
          <h4 className="text-sm font-bold text-gray-g11">
            ₹{formatCurrency(ele?.ele?.price)}
          </h4>
        </div>
        <div className="flex flex-col items-center gap-2">
          <label className="text-xxs font-medium text-gray-0">Quantity</label>
          <h4 className="text-sm font-bold text-gray-g11">
            {ele.ele?.quantity}
          </h4>
        </div>
        <div className="flex flex-col items-center gap-2">
          <label className="text-xxs font-medium text-gray-0">
            Total Price
          </label>
          <h4 className="text-sm font-bold text-gray-g11">
            ₹{formatCurrency(ele?.ele?.totalPrice)}
          </h4>
        </div>
      </div>
      {ele?.ele?.status !== 'PENDING' && (
        <h6 className="text-end text-[8px] font-medium text-gray-0">
          This Coupon is valid for 6 months from date of issue*
        </h6>
      )}
    </>
  );
};

const MyCoupons: React.FC<MyCouponsProps> = ({ data }) => {
  const router = useRouter();
  const [coupon, setCoupon] = useState<string | string[]>('');

  const searchHandle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoupon(e.target.value);
    router.replace({
      pathname: router.pathname,
      query: { query: e.target.value },
    });
  };

  useEffect(() => {
    if (router.isReady && router.query?.query) {
      setCoupon(router.query.query);
    }
  }, [router.isReady, router.query]);

  return (
    <DetailsTemplate heading="My Coupons">
      <SearchInput
        placeholder={'Search coupon by name'}
        handleOnChange={searchHandle}
        value={coupon}
      />
      <div className="mt-3">
        {data?.payload?.length ? (
          data?.payload?.map((ele, i: number) => {
            return (
              <div
                key={i}
                // onClick={() => router.push(`/my-coupons/${ele?.id}`)}
                className={`mt-2 rounded-lg border border-solid border-blue-900 p-2 shadow-xl hover:shadow-2xl ${
                  ele?.status !== 'PENDING'
                    ? 'cursor-pointer'
                    : 'cursor-not-allowed'
                }`}
              >
                {ele?.status === 'PENDING' ? (
                  <Card ele={ele} />
                ) : (
                  <Link href={`/my-coupons/${ele?.id}`}>
                    <Card ele={ele} />
                  </Link>
                )}
              </div>
            );
          })
        ) : (
          <h1 className="flex justify-center items-center h-100 text-base font-medium text-red-100">
            No coupons were found.
          </h1>
        )}
      </div>
    </DetailsTemplate>
  );
};

export default MyCoupons;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const searchQuery = context.query.query || '';
  const tokenCookie = context.req.cookies.token;

  const url = `${ALL_MY_COUPON}?userId=${context.req.cookies.id}&query=${searchQuery}`;

  return fetchWithAuth(url, tokenCookie, context);
}
