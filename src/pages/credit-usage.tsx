/* eslint-disable no-nested-ternary */
import React from 'react';

import KeyFactor from '@/components/credit-score/key-factor';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import CreditCardSvg from '@/public/credit-card.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { TitleCaseCapitalize } from '@/utils/helper';

const CreditUsage = () => {
  const { cibilData } = useCibil();
  // useEffect(() => {
  //   if (!cibilData) {
  //     router.replace('/cibil');
  //   }
  // }, [cibilData]);

  if (!cibilData)
    return (
      <div className="flex items-center justify-center">No data found!</div>
    );

  const activeListData = cibilData.accountTradeLines
    ?.filter((item: any) => item?.accountStatus === 'Active')
    .map((ele: any) => {
      return {
        id: 1,
        label: TitleCaseCapitalize(ele?.acctType) || '-',
        subLabel: TitleCaseCapitalize(ele?.creditGrantor),
        percent: `${(
          (Number(ele?.currentBal) /
            Number(cibilData?.accountSummaries?.totalDisbursedAmount)) *
          100
        ).toFixed(2)}%`,
        img: CreditCardSvg,
      };
    });

  const creditUsagePerformance = (
    totalDisbursedAmt: number,
    totalCurrentBal: number
  ) => {
    if (
      typeof totalDisbursedAmt !== 'number' ||
      typeof totalCurrentBal !== 'number' ||
      totalDisbursedAmt === 0
    ) {
      return '-';
    }

    const ratio = totalCurrentBal / totalDisbursedAmt;

    return ratio <= 0.3
      ? {
          status: 'Excellent',
          style: 'bg-green-50 text-green-700 outline-green-600',
        }
      : ratio <= 0.6
      ? {
          status: 'Average',
          style: 'bg-yellow-50 text-yellow-900 outline-yellow-600',
        }
      : {
          status: 'Poor',
          style: 'bg-red-50 text-amber-800 outline-red-600',
        };
  };

  return (
    <DetailsTemplate
      heading="Credit uses"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="mb-7">
        <SummaryCard
          heading={'Total usage'}
          status={
            creditUsagePerformance(
              Number(cibilData?.accountSummaries?.totalDisbursedAmount),
              Number(cibilData?.accountSummaries?.totalCurrentBalance)
            )?.status
          }
          statusStyle={
            creditUsagePerformance(
              Number(cibilData?.accountSummaries?.totalDisbursedAmount),
              Number(cibilData?.accountSummaries?.totalCurrentBalance)
            )?.style
          }
          stats={[
            {
              label: 'Total usage',
              value:
                `${(
                  (Number(cibilData?.accountSummaries?.totalCurrentBalance) /
                    Number(cibilData?.accountSummaries?.totalDisbursedAmount)) *
                  100
                ).toFixed(2)}%` || '-',
            },
            {
              label: 'Total limit',
              value: `₹${cibilData?.accountSummaries?.totalSanctionedAmount}`,
            },
            {
              label: 'Total used',
              value: `₹${cibilData?.accountSummaries?.totalCurrentBalance}`,
            },
          ]}
        />
      </div>

      <KeyFactor
        heading={'Active accounts'}
        listData={activeListData}
        vector={false}
      />
    </DetailsTemplate>
  );
};

export default CreditUsage;
