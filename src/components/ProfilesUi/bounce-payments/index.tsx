import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import LeftVectorSvg from '@/public/left-vector.svg';
import MotherDairySvg from '@/public/mother-dairy.svg';
import { CookieNames } from '@/utils/constants';

interface BouncePaymentsCardsProps {
  data: any;
}

const BouncePaymentsCards: React.FC<BouncePaymentsCardsProps> = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const redirectToPayment = (profileId: string, repayId: string) => {
    router.push(
      `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${profileId}&token=${
        cookies?.token
      }&route=${`repayment/${repayId}`}&version=v2&refreshToken=${
        cookies?.refreshToken
      }&source=${cookies?.source || ''}&mobile=${cookies?.mobile || ''}`
    );
  };

  return (
    <div className="mb-4 rounded-xl border border-solid border-gray-c13">
      <div
        className="flex items-center justify-between p-4"
        onClick={() => redirectToPayment('', '')}
      >
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-[50px] border border-solid border-gray-c13">
            <Image
              src={MotherDairySvg}
              alt="ProfileImage"
              width={16}
              height={8}
            />
          </div>
          <div className="font-normal">
            <h6 className="text-xs">Mother Dairy</h6>
            <p className="!m-0 text-xxs text-red-10">Overdue by 2 days</p>
          </div>
        </div>
        <Image src={LeftVectorSvg} alt="LeftVectorSvg" width={8} height={8} />
      </div>
      <div className="flex justify-between rounded-b-xl bg-red-c2 p-4">
        <div className="text-black-1000">
          <h1 className="!m-0 text-xs font-normal">Due amount</h1>
          <p className="!m-0 text-sm font-semibold">₹8345</p>
        </div>
        <Button
          btnName="Pay"
          loader={false}
          className="!w-20 bg-red-10 !px-3 !py-2 text-white-0"
          onClick={() => redirectToPayment('', '')}
          btnType=""
        />
      </div>
    </div>
  );
};

export default BouncePaymentsCards;
