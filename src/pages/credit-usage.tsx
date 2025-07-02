import router from 'next/router';
import React, { useEffect } from 'react';

import KeyFactor from '@/components/credit-score/key-factor';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import CreditCardSvg from '@/public/credit-card.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { TitleCaseCapitalize } from '@/utils/helper';

const CreditUsage = () => {
  const { cibilData } = useCibil();
  useEffect(() => {
    if (!cibilData) {
      router.replace('/cibil');
    }
  }, [cibilData]);

  if (!cibilData) return null;

  const activeListData = cibilData?.accountTradeLines
    ?.filter((item) => item?.accountStatus === 'Active')
    .map((ele) => {
      return {
        id: 1,
        label: TitleCaseCapitalize(ele?.acctType) || '---',
        subLabel: TitleCaseCapitalize(ele?.creditGrantor),
        percent: '---%',
        img: CreditCardSvg,
      };
    });
  return (
    <DetailsTemplate
      heading="Credit uses"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="mb-7">
        <SummaryCard
          heading={'Total usage'}
          status="------"
          stats={[
            {
              label: 'Total usage',
              value:
                `${(
                  ((cibilData?.accountSummaries?.totalDisbursedAmount -
                    cibilData?.accountSummaries?.totalCurrentBalance) /
                    cibilData?.accountSummaries?.totalDisbursedAmount) *
                  100
                ).toFixed(2)}%` || '---',
            },
            {
              label: 'Total limit',
              value: `₹${'-------'}`,
            },
            {
              label: 'Total used',
              value: `₹${'-------'}`,
            },
          ]}
        />
      </div>

      <KeyFactor
        heading={'Active cards'}
        listData={activeListData}
        vector={false}
      />
    </DetailsTemplate>
  );
};

export default CreditUsage;
