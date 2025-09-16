import type { GetServerSidePropsContext } from 'next';
import Link from 'next/link';

import Successheading from '@/components/our-voucher-components/payment-success-component/success';
import Voucherpin from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_COUPON_BY_ID } from '@/utils/APIConstant';
import { fetchWithAuth } from '@/utils/helper';

function PaymentPage({ status, quantity, price, totalPrice }) {
  const voucher = status?.payload?.data;

  return (
    <div className={'bg-gradient-to-t from-[#0E8012] to-[#0CA110]'}>
      <DetailsTemplate
        heading={'Payment'}
        className="mt-0 px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
        customHeaderStyle={'bg-[#0CA110] text-white-0'}
      >
        <div className="p-5">
          <Successheading status={voucher?.payload} totalPrice={totalPrice} />
        </div>

        <div className="size-full overflow-hidden rounded-t-2xl bg-white-0 shadow-lg">
          {/* <div className="p-5">
            <Voucher />
          </div> */}

          <div className="p-5">
            <Voucherpin status={voucher?.payload} totalPrice={totalPrice} />
          </div>

          {voucher?.payload?.redeem &&
            Object.keys(voucher?.payload?.redeem).length > 0 && (
              <div className=" items-center p-5">
                <Term
                  heading="How to Redeem"
                  data={
                    voucher?.payload?.redeem?.onlineRedeemingStep
                      ? voucher?.payload.redeem?.onlineRedeemingStep
                      : voucher?.payload.redeem?.offlineRedeemingStep
                      ? voucher?.payload.redeem?.offlineRedeemingStep
                      : voucher?.payload?.redeem
                  }
                />
              </div>
            )}

          <div className="mb-16 p-5">
            <Term
              heading={'Terms & conditions'}
              data={voucher?.payload?.termCondition || []}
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
  const { id: couponId, quantity, price, totalPrice } = context.query;
  const tokenCookie = context.req.cookies.token;

  // Fetch the coupon data
  const cardData = await fetchWithAuth(
    `${GET_COUPON_BY_ID}/single/brandId?id=${couponId}`,
    tokenCookie,
    context
  );

  return {
    props: {
      status: {
        payload: {
          data: cardData?.props?.data || null,
        },
      },
      // Pass these values as numbers (with fallbacks)
      quantity: Number(quantity) || 1,
      price: Number(price) || 0,
      totalPrice: Number(totalPrice) || 0,
    },
  };
}
