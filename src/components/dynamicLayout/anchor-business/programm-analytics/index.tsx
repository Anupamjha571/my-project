import Image from 'next/image';
import React from 'react';

import LimitSanctionedSvg from '@/public/limit-sanctioned.svg';
import OutStandingSvg from '@/public/outstanding-limit.svg';
import ProgrammLimitSvg from '@/public/programm-limit.svg';
import { formatCurrency } from '@/utils/helper';

interface ProgrammAnalyticsProps {
  data: {
    programLimit: number;
  };
  limit: {
    totalCreditLimit: number;
    totalOutstandingAmount: number;
  };
}

const ProgrammAnalytics: React.FC<ProgrammAnalyticsProps> = ({
  data,
  limit,
}) => (
  <div className="flex flex-wrap gap-6">
    <div className="grow rounded-xl border border-solid border-blue-c14 bg-white-0 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-blue-c7">Program Limit:</p>
        <Image src={ProgrammLimitSvg} alt="ProgrammLimitSvg" />
      </div>

      <p className="text-base font-semibold text-blue-c7">
        Rs. {data?.programLimit ? formatCurrency(data?.programLimit) : 0}
      </p>
    </div>

    <div className="grow rounded-xl border border-solid border-blue-c14 bg-white-0 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-blue-c7">
          Credit Limit Sanctioned:
        </p>
        <Image src={LimitSanctionedSvg} alt="ProgrammLimitSvg" />
      </div>

      <p className="text-base font-semibold text-blue-c7">
        Rs.{' '}
        {limit?.totalCreditLimit ? formatCurrency(limit?.totalCreditLimit) : 0}
      </p>
    </div>

    <div className="grow rounded-xl border border-solid border-blue-c14 bg-white-0 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-blue-c7">Outstanding Amount:</p>
        <Image src={OutStandingSvg} alt="ProgrammLimitSvg" />
      </div>

      <p className="text-base font-semibold text-blue-c7">
        Rs.{' '}
        {limit?.totalOutstandingAmount
          ? formatCurrency(limit?.totalOutstandingAmount)
          : 0}
      </p>
    </div>
  </div>
);

export default ProgrammAnalytics;
