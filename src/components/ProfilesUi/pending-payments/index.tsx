import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import MotherDairySvg from '@/public/mother-dairy.svg';
import { CookieNames } from '@/utils/constants';
import { capitalize } from '@/utils/helper';

const PendingPayments = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const redirectToPayment = (userId: string, repayId: string) => {
    router.push(
      `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${userId}&token=${
        cookies?.token
      }&route=repayment/${repayId || 'KM-9090'}&version=v2&refreshToken=${
        cookies?.refreshToken
      }&source=${cookies?.source || ''}&mobile=${cookies?.mobile || ''}`
    );
  };

  return (
    <div className="rounded-xl border border-solid border-gray-c13 p-4">
      {data?.map((ele, i) => (
        <React.Fragment key={i}>
          <div
            className={`mb-4 flex items-center justify-between ${
              i !== 0 ? 'mt-4' : ''
            }`}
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
                <h6 className="text-xs">
                  {ele?.supplierName ? capitalize(ele?.supplierName) : ''}
                </h6>
                <p className="!m-0 text-xxs text-red-10">Overdue by 2 days</p>
              </div>
            </div>
            <Button
              btnName="Pay"
              loader={false}
              className="!w-20 bg-blue-900 !px-3 !py-2 text-white-0"
              onClick={() => redirectToPayment(ele?.userId, ele?.id)}
              btnType="Primary"
            />
          </div>
          <hr />
        </React.Fragment>
      ))}
    </div>
  );
};

export default PendingPayments;
