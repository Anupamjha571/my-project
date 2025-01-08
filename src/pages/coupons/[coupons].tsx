import { GetServerSidePropsContext } from 'next';
import React from 'react';

import { GET_COUPONS_BY_BRAND } from '@/utils/APIConstant';
import OffersCard from '@/components/offers-card-components/offersCard';
import { fetchWithAuth } from '@/utils/helper';
import DetailsTemplate from '@/templates/DetailsTemplate';

interface CouponIdProps {
  data: {
    payload: Array<any>;
  };
}

const CouponId: React.FC<CouponIdProps> = ({ data }) => {
  return (
    <DetailsTemplate heading={'Coupons'}>
      <div className="pb-20">
        {data?.payload?.length ? (
          <div className="flex flex-wrap justify-between gap-4 pt-4">
            {data?.payload?.map((item, j) => (
              <OffersCard key={j} item={item} />
            ))}
          </div>
        ) : (
          <h1 className="text-sm font-semibold text-red-100 tracking-tighter flex justify-center items-center h-100">
            Sorry No Data Found
          </h1>
        )}
      </div>
    </DetailsTemplate>
  );
};

export default CouponId;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const CouponId = context.query.coupons || '';
  const tokenCookie = context.req.cookies.token;
  return fetchWithAuth(
    `${GET_COUPONS_BY_BRAND}/${CouponId}`,
    tokenCookie,
    context
  );
}
