import React, { useState } from 'react';

import BottomSheet from '@/components/bottomSheet';
import CreditCard from '@/components/credit-score/CreditCard';
import KeyFactor from '@/components/credit-score/key-factor';
import PaymentHistoryCalender from '@/components/credit-score/Payment-history-calender';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import CreditCardSvg from '@/public/credit-card.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { formatCurrency, TitleCaseCapitalize } from '@/utils/helper';

const CreditMix = () => {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [bottomSheetData, setBottomSheetData] = useState(false);

  const { cibilData } = useCibil();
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
  const activeListData = cibilData?.accountTradeLines
    ?.filter((item) => item?.accountStatus === 'Active')
    .map((ele) => {
      return {
        id: 1,
        label: TitleCaseCapitalize(ele?.acctType) || '---',
        subLabel: TitleCaseCapitalize(ele?.creditGrantor),
        img: CreditCardSvg,
        onClick: () => {
          setBottomSheet(true);
          setBottomSheetData(ele);
        },
      };
    });

  return (
    <DetailsTemplate
      heading="Credit mix"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="mb-7">
        <SummaryCard
          heading={'Overall credit card summary'}
          status={'Poor'}
          stats={[
            {
              label: 'Overall cards',
              value: '---',
            },
            {
              label: 'Active cards',
              value: '---',
            },
          ]}
        />
      </div>
      <KeyFactor heading={'Active cards'} listData={activeListData} />
      {bottomSheet && (
        <>
          <div className="fixed inset-0 bg-black-10 bg-opacity-50" />
          <div className="fixed bottom-0 left-0 z-50 w-full">
            <BottomSheet
              heading="Loan Details"
              toggleSupplierModal={() => setBottomSheet(false)}
            >
              <CreditCard
                data={{
                  heading: TitleCaseCapitalize(bottomSheetData?.acctType),
                  subHeading: TitleCaseCapitalize(
                    bottomSheetData?.creditGrantor
                  ),
                  status: bottomSheetData?.accountStatus,
                  stats: [
                    {
                      id: '1',
                      label: 'Start date',
                      value: bottomSheetData?.acctStartDate || '-',
                    },
                    {
                      id: 2,
                      label: 'End date',
                      value: bottomSheetData?.closedDt || '-',
                    },
                    {
                      id: 3,
                      label: 'Credit limit',
                      value: `₹${formatCurrency(
                        bottomSheetData.creditLimit ?? '-'
                      )}`,
                    },
                    {
                      id: 4,
                      label: 'Used limit',
                      value: `₹${formatCurrency(
                        bottomSheetData.currentBal ?? '-'
                      )}`,
                    },
                  ],
                }}
                statusStyle={
                  bottomSheetData?.accountStatus === 'Active'
                    ? 'bg-green-50 text-green-800 outline-green-600'
                    : 'bg-red-50 text-amber-800 outline-red-600'
                }
              />
              <div className="mt-2 p-4">
                <h1 className="mb-4 justify-start text-sm font-medium text-blue-950">
                  Payment history
                </h1>
                <div className="rounded-xl border p-4">
                  <PaymentHistoryCalender
                    chartData={bottomSheetData?.paymentHistory}
                  />
                </div>
              </div>
            </BottomSheet>
          </div>
        </>
      )}
    </DetailsTemplate>
  );
};

export default CreditMix;
