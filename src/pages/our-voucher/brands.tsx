import type { GetServerSidePropsContext } from 'next';

import Search from '@/components/our-voucher-components/brand-voucher-component/searchbar';
import Voucher from '@/components/our-voucher-components/brand-voucher-component/voucher';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_BRAND_CATEGORY, GET_BRAND_VOUCHER } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function Brands({ data }: { data: { payload: any } | null }) {
  console.log(data);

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
          <Search data={data?.payload?.category} />
        </div>
        {/* <Link href="/our-voucher/swiggy-voucher"> */}
        <div className="p-4">
          <Voucher data={data?.payload?.voucher} />
        </div>
        {/* </Link>s */}
      </DetailsTemplate>
    </div>
  );
}

export default Brands;
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const body = {
    Authorization: `Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=`,
  };
  const url = attachParams(GET_BRAND_VOUCHER, {
    categoryId: context.query.categoryId || '',
  });

  const categoryData = await fetchWithAuth(
    GET_BRAND_CATEGORY,
    '',
    context,
    body
  );
  const VoucherData = await fetchWithAuth(url.href, '', context, body);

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
