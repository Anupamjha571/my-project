import type { GetServerSidePropsContext } from 'next';
import Head from 'next/head';
import React from 'react';

import OffersCard from '@/components/offers-card-components/offersCard';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_COUPONS_BY_BRAND } from '@/utils/APIConstant';
import { META_TITLE } from '@/utils/constants';
import { fetchWithAuth } from '@/utils/helper';

interface CouponIdProps {
  data: {
    payload: Array<any>;
  };
}

const CouponId: React.FC<CouponIdProps> = ({ data }) => {
  return (
    <div>
      <Head>
        <title>{META_TITLE.COUPON_DETAILS}</title>
      </Head>
      <DetailsTemplate
        heading={'Coupons'}
        className={'flex flex-col'}
        childrenClass={'!overflow-auto'}
      >
        <div className="">
          {data?.payload?.length ? (
            <div className="grid grid-cols-2 gap-4">
              {data?.payload?.map((item, j) => (
                <OffersCard key={j} item={item} />
              ))}
            </div>
          ) : (
            <h1 className="flex h-100 items-center justify-center text-sm font-semibold tracking-tighter text-red-100">
              Sorry No Data Found
            </h1>
          )}
        </div>
      </DetailsTemplate>
    </div>
  );
};

export default CouponId;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const couponId = context.query.coupons || '';
  const tokenCookie = context.req.cookies.token;
  return fetchWithAuth(
    `${GET_COUPONS_BY_BRAND}/${couponId}`,
    tokenCookie,
    context
  );
}
