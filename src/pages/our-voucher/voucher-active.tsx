import Image from 'next/image';
import Link from 'next/link';

import Voucher from '@/components/our-voucher-components/payment-success-component/voucherpin';
import Term from '@/components/our-voucher-components/swiggy-voucher-components/term';
import Card from '@/components/our-voucher-components/voucher-history-component/cardcomponent';
import DetailsTemplate from '@/templates/DetailsTemplate';

function History() {
  const card = [
    { heading: 'Valid', value: 'till 15 July 2025' },
    { heading: 'Issued', value: '21 Jan 2025' },
    {
      heading: 'Status',
      value: (
        <Image
          src="/active.svg"
          alt="active"
          width={22}
          height={22}
          className="inline-block size-11 align-middle"
        />
      ),
    },
    { heading: 'Amount paid', value: '₹1350' },
  ];

  const terms = [
    'Access Swiggy money from the account section in Swiggy App.',
    'Access Swiggy money from the account section in Swiggy App.',
    'Access Swiggy money from the account section in Swiggy App.',
  ];

  return (
    <DetailsTemplate
      heading="Voucher Active"
      className="mt-0 px-0"
      paddingX="px-0"
      headerBottomMargin="mb-0"
      paddingY="py-0"
    >
      <div className="relative pb-12">
        <div className="p-8 text-center">
          <Image
            src="/swiggy.svg"
            alt="swiggy"
            width={53}
            height={53}
            className="mx-auto"
          />
          <h6>Swiggy Voucher</h6>
        </div>

        <div className="w-full items-center p-4">
          <Card data={card} />
        </div>

        <div className="mt-3 w-full p-4">
          <Voucher heading="Voucher code and Pin" />
        </div>

        <div className="mt-3 w-full items-center p-4">
          <Term heading="How to Redeem" data={terms} />
        </div>

        <div className="mb-8 mt-3 p-4">
          <Term heading="Terms & conditions" data={terms} />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-3 flex w-full justify-center">
        <Link href="/our-voucher/history">
          <div className="rounded-full bg-[#244CA1] px-[135px] py-3 font-semibold text-white-0 shadow-lg">
            Go to home
          </div>
        </Link>
      </div>
    </DetailsTemplate>
  );
}

export default History;
