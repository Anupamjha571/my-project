import type { GetServerSidePropsContext } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import VoucherPin from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
import Card from '@/components/our-voucher-components/voucher-history-component/cardcomponent';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { ALL_MY_COUPON } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function Voucherexpire({
  statuscard,
}: {
  statuscard: { payload: any } | null;
}) {
  const voucher = statuscard?.payload?.data;
  const isActive = voucher?.status === 'COMPLETED';

  return (
    <DetailsTemplate
      heading={'Voucher Detail'}
      className="mt-0 bg-[#F7F7F7] px-0"
      paddingX="px-0"
      headerBottomMargin="mb-0"
      paddingY="py-0"
    >
      <div className="h-full bg-[#F7F7F7] p-5">
        <div className="p-8">
          <Image
            src={voucher?.brandLogo || voucher?.image?.url}
            width={45}
            height={45}
            alt={voucher?.image?.fileName || 'Voucher Image'}
            className="mx-auto"
          />
          <h6 className="text-center">{voucher?.image?.fileName || ''}</h6>
        </div>

        <div className="w-full items-center text-center">
          <Card statuscard={voucher} />
        </div>

        {isActive && (
          <>
            <div className="mt-3 w-full ">
              <VoucherPin />
            </div>

            {/* <div className="mt-3 w-full items-center">
              <Term heading="How to Redeem" />
            </div> */}

            <div className="mb-20 mt-3">
              <Term
                heading="Terms & conditions"
                data={voucher?.termCondition || []}
              />
            </div>
          </>
        )}

        <div className="fixed inset-x-0 bottom-3 flex w-full justify-center">
          <Link href="/our-voucher/history">
            <div className="rounded-full bg-[#244CA1] px-[135px] py-3 font-semibold text-white-0 shadow-lg">
              Go to home
            </div>
          </Link>
        </div>
      </div>
    </DetailsTemplate>
  );
}

export default Voucherexpire;
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const tokenCookie = {
    Authorization: `Bearer ${context.req.cookies.token}`,
  };

  const userId = context.query.userId || '';
  const status = context.query.status || '';
  const voucherId = context.query.id || '';

  const url = attachParams(ALL_MY_COUPON, {
    userId: String(userId),
    status: String(status),
  });

  const cardData = await fetchWithAuth(url.href, '', context, tokenCookie);

  const vouchers = cardData?.props?.data?.payload || [];

  const selectedVoucher =
    vouchers.find((voucheritem: any) => voucheritem.id === voucherId) || null;

  return {
    props: {
      statuscard: {
        payload: {
          data: selectedVoucher,
        },
      },
    },
  };
}
