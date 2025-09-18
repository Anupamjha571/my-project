import type { GetServerSidePropsContext } from 'next';
import Link from 'next/link';

import Successheading from '@/components/our-voucher-components/payment-success-component/success';
import Voucherpin from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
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
    <div
      className={
        isActive
          ? 'bg-gradient-to-t from-[#0E8012] to-[#0CA110]'
          : 'bg-gradient-to-t from-[#A11010] to-[#ad1f1f]'
      }
    >
      <DetailsTemplate
        heading="Payment"
        className="mt-0 px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
        customHeaderStyle={
          isActive ? 'bg-[#0CA110] text-white-0' : 'bg-[#A11010] text-white-0'
        }
      >
        <div className="p-5">
          <Successheading status={voucher} totalPrice={totalPrice} />
        </div>

        <div className="size-full overflow-hidden rounded-t-2xl bg-white-0 shadow-lg">
          {isActive && (
            <div className="p-5">
              <Voucherpin status={voucher} totalPrice={totalPrice} />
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
          <div className="mb-16 p-5">
            <Term
              heading="Terms & conditions"
              data={voucher?.termCondition || []}
            />
          </div>
          <div className="fixed bottom-0 flex w-full justify-center">
            <Link href="/our-voucher">
              <div className="rounded-sm bg-white-0 pb-3">
                <div className="shadow-l rounded-full bg-[#244CA1] px-[130px] py-3 font-semibold text-white-0">
                  Go to home
                </div>
              </div>
            </Link>
          </div>
        </div>
      </DetailsTemplate>
    </div>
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
