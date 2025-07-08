import Image from 'next/image';
import React from 'react';

import { TitleCaseCapitalize } from '@/utils/helper';

import Guage from './Gauge';

interface CardProps {
  name?: string;
  paymentStats: any;
  scores: any[];
  waitTime?: number | string;
}

const CreditScoreCard: React.FC<CardProps> = ({
  name,
  scores,
  paymentStats,
  waitTime,
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-white-0 p-4">
      <div className="text-center">
        <h1 className="text-base font-semibold text-blue-950">{`Hi, ${TitleCaseCapitalize(
          name || ''
        )}`}</h1>
        <h2 className="text-xs text-blue-950 opacity-60">
          Your credit score is
        </h2>
      </div>
      <Guage value={scores ? scores[0]?.value : 0} />
      <h3 className="rounded-md bg-blue-50 px-2 py-1 text-center text-xxs font-normal text-blue-950 opacity-60">
        {waitTime === 0
          ? 'Recheck available'
          : `Recheck available after ${waitTime}`}
      </h3>
      <div className="flex w-full items-center justify-between">
        {paymentStats?.map((stat: any, i: number) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <Image src={stat?.img} alt={'check-mark'} />
            <h1 className="text-xs font-medium text-blue-950 opacity-60">
              {stat?.label}
            </h1>
            <h1 className="text-xs font-medium text-blue-950">
              {stat?.value ?? ''}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreditScoreCard;
