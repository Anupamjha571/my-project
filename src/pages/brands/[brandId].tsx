import { GetServerSidePropsContext } from 'next';
import React from 'react';

import { GET_BRAND_BY_ID } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import BrandCard from '@/components/offers-card-components/brandCard';
import DetailsTemplate from '@/templates/DetailsTemplate';

interface BrandIdProps {
  data: {
    payload: Array<any>;
  };
}

const BrandId: React.FC<BrandIdProps> = ({ data }) => {
  return (
    <DetailsTemplate heading="Brands" className="pb-24">
      <div className="pb-20">
        {data?.payload?.length ? (
          <>
            <h1 className="my-3 text-xs font-semibold text-black">
              Explore All Brands
            </h1>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {data?.payload?.map((item, j) => (
                <BrandCard key={j} item={item} />
              ))}
            </div>
          </>
        ) : (
          <h1 className="text-sm font-semibold text-red-100 tracking-tighter flex justify-center items-center h-100">
            Sorry No Data Found
          </h1>
        )}
      </div>
    </DetailsTemplate>
  );
};

export default BrandId;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const brandId = context.query.brandId || '';
  const tokenCookie = context.req.cookies.token;

  return fetchWithAuth(`${GET_BRAND_BY_ID}/${brandId}`, tokenCookie, context);
}
