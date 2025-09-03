import type { GetServerSidePropsContext } from 'next';

import Button from '@/components/our-voucher-components/history-component/button';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { ALL_MY_COUPON } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function App({ statuscard }: { statuscard: { payload: any } | null }) {
  return (
    <>
      <DetailsTemplate
        heading={' Voucher history'}
        className="mt-0 overflow-y-auto px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        {/* <div className=" size-full bg-[#EDF2FF]">
          <div className="p-5">
            <Search />
          </div> */}

        <div className="">
          <Button statuscard={statuscard?.payload?.data || []} />
        </div>
        {/* </div> */}
      </DetailsTemplate>
    </>
  );
}

export default App;
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const tokenCookie = {
    Authorization: `Bearer 49ae5bba-463e-40ea-bbe9-7b67410ef930`,
  };

  const userId = context.query.userId || '';
  const status = context.query.status || '';

  const url = attachParams(ALL_MY_COUPON, {
    userId: String(userId),
    status: String(status),
  });

  const cardData = await fetchWithAuth(url.href, '', context, tokenCookie);

  return {
    props: {
      statuscard: {
        payload: {
          data: cardData?.props?.data || [],
        },
      },
    },
  };
}
