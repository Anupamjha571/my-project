/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/navigation';
import React from 'react';

import CreditScoreCard from '@/components/credit-score/CreditScoreCard';
import KeyFactor from '@/components/credit-score/key-factor';
import { useCibil } from '@/context/CibilContext';
import CalenderSvg from '@/public/calender-icon.svg';
import CheckMark from '@/public/checkMark-bg-breen.svg';
import EnquireSvg from '@/public/doc.svg';
import MixSvg from '@/public/mix.svg';
import UsageSvg from '@/public/pi-svg.svg';
import WarnSvg from '@/public/warn.svg';
import AgeSvg from '@/public/watch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';

function CreditScore() {
  const { cibilData } = useCibil();

  const router = useRouter();
  // useEffect(() => {
  //   if (!cibilData) {
  //     router.replace('/cibil');
  //   }
  // }, [cibilData]);
  if (!cibilData) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        No data found!
      </div>
    );
  }
  const historyPercent =
    cibilData.totalInstallments &&
    cibilData.bouncedDpds &&
    (
      ((cibilData.totalInstallments - cibilData.bouncedDpds) /
        cibilData.totalInstallments) *
      100
    ).toFixed(2);

  const status = (min: number, max: number) => {
    if (historyPercent < min) {
      return { text: 'Poor', style: '' };
    }
    if (historyPercent < max) {
      return { text: 'Average', style: '' };
    }
    return { text: 'Excellent', style: 'text-[#15803d]' };
  };
  const listData = [
    {
      id: 1,
      label: 'Payment history',
      img: CalenderSvg,
      percent: `${historyPercent}%`,
      status: status(70, 90).text,
      statusStyle: status(70, 90).style,
      onClick: () => router?.push('/payment-history'),
    },
    {
      id: 2,
      label: 'Credit Usage',
      img: UsageSvg,
      percent: '100%',
      status: 'Excellent',
      onClick: () => router?.push('/credit-usage'),
    },
    {
      id: 3,
      label: 'Credit mix',
      img: MixSvg,
      percent: '100%',
      status: 'Excellent',
      onClick: () => router?.push('/credit-mix'),
    },
    {
      id: 1,
      label: 'Credit age',
      img: AgeSvg,
      percent: '100%',
      status: 'Excellent',
      onClick: () => router?.push('/credit-age'),
    },
    {
      id: 1,
      label: 'Credit enquiry',
      img: EnquireSvg,
      percent: '100%',
      status: 'Excellent',
      onClick: () => router?.push('/credit-enquiry'),
    },
  ];

  return (
    <DetailsTemplate
      heading="Credit score"
      creditScore={true}
      className="flex h-auto flex-col justify-between"
      headerBottomMargin="0"
    >
      <div>
        <div className="mb-7">
          <CreditScoreCard
            name={
              cibilData?.name &&
              decodeURIComponent(cibilData?.name.replace(/\+/g, ' '))
            }
            scores={cibilData?.scores && cibilData?.scores}
            paymentStats={[
              {
                label:
                  cibilData?.bouncedDpds === cibilData?.totalInstallments
                    ? 'No late payments'
                    : 'Late payments',
                value: cibilData?.bouncedDpds
                  ? `${cibilData?.bouncedDpds} late payments`
                  : '',
                img:
                  cibilData?.bouncedDpds === cibilData?.totalInstallments
                    ? CheckMark
                    : WarnSvg,
              },
              {
                label:
                  cibilData?.overdueAmount === 0 ? 'No overdue' : 'Overdue',
                value: cibilData?.accountSummaries?.overdueAccounts
                  ? `${cibilData?.accountSummaries?.overdueAccounts} overdue`
                  : '',
                img: cibilData?.overdueAmount === 0 ? CheckMark : WarnSvg,
              },
            ]}
          />
        </div>
        <KeyFactor
          heading={'Key factors impacting your score'}
          listData={listData}
        />
      </div>
    </DetailsTemplate>
  );
}

export default CreditScore;
