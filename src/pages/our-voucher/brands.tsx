import type { GetServerSidePropsContext } from 'next';
import { useState } from 'react';

import Search from '@/components/our-voucher-components/brand-voucher-component/searchbar';
import Voucher from '@/components/our-voucher-components/brand-voucher-component/voucher';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_BRAND_CATEGORY, GET_BRAND_VOUCHER } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function Brands({ data }: { data: { payload: any } | null }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  return (
    <div className=" ">
      <DetailsTemplate
        heading={'Brand Voucher'}
        className="mt-0 overflow-hidden px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        <div className=" whitespace-nowrap bg-[#EDF2FF] p-4">
          <Search
            data={data?.payload?.category}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
        {/* <Link href="/our-voucher/swiggy-voucher"> */}
        <div className=" p-4">
          <Voucher
            data={data?.payload?.voucher}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
          />
        </div>
        {/* </Link>s */}
      </DetailsTemplate>
    </div>
  );
}

export default Brands;
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { token } = context.req.cookies;
  const url = attachParams(GET_BRAND_VOUCHER, {
    categoryId: context.query.categoryId || '',
  });

  const categoryData = await fetchWithAuth(GET_BRAND_CATEGORY, token, context);

  const VoucherData = await fetchWithAuth(url.href, token, context);

  return {
    props: {
      data: {
        payload: {
          category: categoryData?.props?.data || [],
          voucher: VoucherData?.props?.data || [],
        },
      },
    },
  };
}
