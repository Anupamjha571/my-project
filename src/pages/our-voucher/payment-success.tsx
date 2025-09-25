import type { GetServerSidePropsContext } from 'next';
import Link from 'next/link';

import Successheading from '@/components/our-voucher-components/payment-success-component/success';
import Voucherpin from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/voucher-components/term';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { ALL_MY_COUPON } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

function PaymentPage({
  status,
  totalPrice,
}: {
  status: { payload: any } | null;
  totalPrice: number;
}) {
  const voucher = status?.payload?.data;
  const isActive = voucher?.status === 'COMPLETED';

  return (
    <DetailsTemplate
      heading="Payment"
      className="mt-0 px-0"
      paddingX="px-0"
      headerBottomMargin="mb-0"
      paddingY="py-0"
    >
      <div>
        <Successheading status={voucher} totalPrice={totalPrice} />
      </div>

      <div className="size-full overflow-hidden rounded-t-2xl bg-gray-50 shadow-lg">
        {isActive && (
          <div className="p-5">
            <Voucherpin status={voucher} />
          </div>
        )}
        {voucher?.redeem && Object.keys(voucher.redeem).length > 0 && (
          <div className="items-center p-5">
            <Term
              heading="How to Redeem"
              data={
                voucher.redeem.onlineRedeemingStep ||
                voucher.redeem.offlineRedeemingStep ||
                voucher.redeem
              }
            />
          </div>
        )}
        <div className="mb-12 p-5">
          <Term
            heading="Terms & conditions"
            data={voucher?.termCondition || []}
          />
        </div>
        <div className="fixed inset-x-0 bottom-0 flex w-auto justify-center bg-gray-50 pb-3">
          <Link href="/our-voucher">
            <div className="rounded-full bg-blue-900 px-32 py-3 font-semibold text-white-0 shadow-sm">
              Go to home
            </div>
          </Link>
        </div>
      </div>
    </DetailsTemplate>
  );
}

export default PaymentPage;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { token } = context.req.cookies;
  const userId = String(context.query.userId || '');
  const status = String(context.query.status || '');
  const voucherId = String(context.query.id || '');
  const { totalPrice } = context.query;

  const url = attachParams(ALL_MY_COUPON, { userId, status });
  const cardData = await fetchWithAuth(url.href, token, context);

  const vouchers = cardData?.props?.data?.payload || [];

  const selectedVoucher =
    vouchers.find((voucher: any) => voucher?.couponId === voucherId) || null;

  return {
    props: {
      status: {
        payload: {
          data: selectedVoucher,
        },
      },
      totalPrice: Number(totalPrice) || 0,
    },
  };
}
