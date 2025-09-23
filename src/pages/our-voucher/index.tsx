import type { GetServerSidePropsContext } from 'next';
import Head from 'next/head';

import DynamicLayout from '@/components/dynamicLayout/layout';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { OUR_VOUCHER } from '@/utils/APIConstant';
import { META_TITLE } from '@/utils/constants';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function OurVouchers({ data }: { data: { payload: any } | null }) {
  return (
    <>
      <Head>
        <title>{META_TITLE.OFFERS}</title>
      </Head>
      <GlobalTemplate
        meta={null}
        pageTitle={'Brand vouchers'}
        showHeader={true}
        bodyClassName="!bg-white-300"
        limit={false}
      >
        <DynamicLayout
          layoutData={data?.payload?.rs || []}
          data={data?.payload?.voucher}
        />
      </GlobalTemplate>
    </>
  );
}

export default OurVouchers;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const token = context.req.cookies?.token || '';
  const body = {
    Authorization: `Bearer ${token}`,
    bn: '1',
    os: 'WEB',
    dt: 'BROWSER',
  };

  const url = attachParams(OUR_VOUCHER, {
    id: 'PAGE-101',
    type: 'VOUCHER',
  });

  return fetchWithAuth(url.href, token, context, body);
}
