import router from 'next/router';
import React, { useEffect } from 'react';

import Button from '@/components/Button';
import KeyFactor from '@/components/credit-score/key-factor';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import BankSvg from '@/public/bank.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';

const CreditEnquiry = () => {
  const { cibilData } = useCibil();
  useEffect(() => {
    if (!cibilData) {
      router.replace('/cibil');
    }
  }, [cibilData]);

  if (!cibilData)
    return (
      <div className="flex h-screen w-full items-center justify-center">
        No data found!
      </div>
    );
  if (!cibilData?.inquiryHistory || cibilData?.inquiryHistory?.length === 0) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center gap-10">
        <h1 className="text-sm font-semibold text-blue-950">
          No credit enquiries found!
        </h1>
        <Button
          btnType="primary"
          btnName="Go back"
          onClick={() => router.push('/credit-score')}
          className="!w-2/3"
        />
      </div>
    );
  }
  const listData = cibilData?.inquiryHistory?.map((enquiry: any) => {
    return {
      id: enquiry?.index || '-',
      label: enquiry?.creditInqPurpsType || '-',
      subLabel: enquiry?.lenderName || '-',
      img: BankSvg,
      percent: enquiry?.inquiryDt || '-',
      // status: enquiry?.ownershipType || '---',
    };
  });
  return (
    <DetailsTemplate
      heading="Credit enquiry"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="mb-7">
        <SummaryCard
          heading={'Overall credit card summary'}
          statusStyle={'hidden'}
          stats={[
            {
              label: 'Total enquiries',
              value: cibilData?.inquiryHistory?.length ?? '-',
            },
            {
              label: 'Lifetime accounts',
              value: cibilData?.accountSummaries?.noOfAccounts ?? '-',
            },
          ]}
        />
      </div>
      <KeyFactor heading={'Enquired for'} listData={listData} vector={false} />
    </DetailsTemplate>
  );
};

export default CreditEnquiry;
