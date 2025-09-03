import Image from 'next/image';

import Card from '@/components/our-voucher-components/voucher-history-component/cardcomponent';
import DetailsTemplate from '@/templates/DetailsTemplate';

function Voucherexpire() {
  const card = [
    { heading: 'Valid', value: 'Expired 16 August 2025' },
    { heading: 'Issued', value: '21 Jan 2025' },

    {
      heading: 'Status',
      value: (
        <Image
          src="/expiregrey.svg"
          alt="expire"
          width={22}
          height={22}
          className="inline-block size-11 align-middle"
        />
      ),
    },

    { heading: 'Amount paid', value: '₹1350' },
  ];

  return (
    <>
      <DetailsTemplate
        heading={'Voucher Expired'}
        className="mt-0  px-0"
        paddingX="px-0"
        headerBottomMargin="mb-0"
        paddingY="py-0"
      >
        <div className="h-full bg-[#F7F7F7]  p-5">
          {/* <div className="flex justify-between p-4 ">
          <img src={arrow} />
          <img src={vector} />
        </div> */}
          <div className="  p-8 text-center  ">
            <Image
              src="/swiggy.svg"
              width={45}
              height={45}
              className="item-center mx-auto"
            />
            <h6> Swiggy Voucher</h6>
          </div>

          <div className=" w-full items-center text-center">
            <Card data={card} />
          </div>
        </div>
      </DetailsTemplate>
    </>
  );
}

export default Voucherexpire;
