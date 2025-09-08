import Image from 'next/image';
import React from 'react';

import RefreshSvg from '@/public/refresh.svg';
import { totalLimitleft } from '@/utils/constants';
import { formatCurrency } from '@/utils/helper';

const LimitShimmer = () => (
  <div className="flex h-[42px] animate-pulse items-center justify-between gap-2 rounded-[111px] bg-blue-c23 px-3 py-[6px] text-xxs text-white-0">
    <div>
      <div className="mb-1 h-2 w-16 rounded bg-[#FFFFFF4D]" />
      <div className="h-3 w-20 rounded bg-[#FFFFFF80]" />
    </div>
    <div className="size-5 rounded-full bg-[#FFFFFF66]" />
  </div>
);

interface LimitProps {
  loader: boolean;
  avaliableLimit: number;
  updateAvaliableCredit: () => void;
}

const Limit: React.FC<LimitProps> = ({
  loader,
  avaliableLimit,
  updateAvaliableCredit,
}) => {
  return (
    <>
      {loader ? (
        <LimitShimmer />
      ) : (
        <div className="flex items-center justify-between gap-2 rounded-[111px] bg-blue-c23 px-3 py-[6px] text-xxs text-white-0">
          <div>
            <h1 className="font-normal">{totalLimitleft}</h1>
            <p className="font-semibold">
              ₹ {avaliableLimit ? formatCurrency(avaliableLimit) : 0}
            </p>
          </div>
          <Image
            src={RefreshSvg}
            alt="RefreshSvg"
            className="cursor-pointer"
            onClick={updateAvaliableCredit}
          />
        </div>
      )}
    </>
  );
};
export default Limit;
