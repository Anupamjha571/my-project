import type { GetServerSidePropsContext } from 'next';
import Head from 'next/head';
import React from 'react';

import BrandCard from '@/components/offers-card-components/brandCard';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_BRAND_BY_ID } from '@/utils/APIConstant';
import { META_TITLE } from '@/utils/constants';
import { fetchWithAuth } from '@/utils/helper';

interface BrandIdProps {
  data: {
    payload: Array<any>;
  };
}

const BrandId: React.FC<BrandIdProps> = ({ data }) => {
  return (
    <div>
      <Head>
        <title>{META_TITLE.BRAND}</title>
      </Head>
      <DetailsTemplate
        heading="Brands"
        className={'flex flex-col'}
        childrenClass={'!overflow-auto'}
      >
        {/* <div className='h-full'> */}
        {data?.payload?.length ? (
          <>
            <h1 className="my-3 text-xs font-semibold text-black-10">
              Explore All Brands
            </h1>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {data?.payload?.map((item, j) => (
                <BrandCard key={j} item={item} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <h1 className="text-sm font-semibold tracking-tighter text-red-100">
              Sorry No Data Found
            </h1>
          </div>
        )}
        {/* </div> */}
      </DetailsTemplate>
    </div>
  );
};

export default BrandId;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const brandId = context.query.brandId || '';
  const tokenCookie = context.req.cookies.token;

  return fetchWithAuth(`${GET_BRAND_BY_ID}/${brandId}`, tokenCookie, context);
}
