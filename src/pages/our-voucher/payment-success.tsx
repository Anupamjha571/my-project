import Link from 'next/link';

import Successheading from '@/components/our-voucher-components/payment-success-component/success';
import Voucherpin from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
import Voucher from '@/components/our-voucher-components/swiggy-voucher-components/voucher-card';
import DetailsTemplate from '@/templates/DetailsTemplate';

function PaymentPage() {
  return (
    <>
      <div className="bg-gradient-to-t from-[#0E8012] to-[#0CA110]">
        <DetailsTemplate
          heading={'Payment complete'}
          className="mt-0 px-0"
          paddingX="px-0"
          headerBottomMargin="mb-0"
          paddingY="py-0"
          customHeaderStyle={'bg-[#0CA110] text-white-0'}
          arrowClass={'invert'}
        >
          <div className="  p-5  ">
            <Successheading />
          </div>

          <div className="size-full   overflow-hidden rounded-t-2xl bg-white-0 shadow-lg ">
            <div className="  p-5">
              <Voucher />
            </div>

            <div className="  p-5">
              <Voucherpin />
            </div>

            <div className="mb-16 p-5">
              <Term heading={'Terms & conditions'} />
            </div>
            <div className="fixed bottom-3 flex w-full justify-center">
              <Link href="/our-voucher/history">
                <div className="  shadow-l rounded-full bg-[#244CA1] px-[130px] py-3 font-semibold text-white-0">
                  Go to home
                </div>
              </Link>
            </div>
          </div>
        </DetailsTemplate>
      </div>
    </>
  );
}

export default PaymentPage;
