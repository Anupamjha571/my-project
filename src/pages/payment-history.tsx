/* eslint-disable no-nested-ternary */
import router from 'next/router';
import React, { useEffect, useState } from 'react';

import BottomSheet from '@/components/bottomSheet';
import CreditCard from '@/components/credit-score/CreditCard';
import KeyFactor from '@/components/credit-score/key-factor';
import PaymentHistoryCalender from '@/components/credit-score/Payment-history-calender';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import CreditCardSvg from '@/public/credit-card.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { TitleCaseCapitalize } from '@/utils/helper';

const PaymentHistoryPage = () => {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [bottomSheetData, setBottomSheetData] = useState(null);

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
        img: CreditCardSvg,
        onClick: () => {
          setBottomSheet(true);
          setBottomSheetData(ele);
        },
      };
    });

  const closedListData = cibilData?.accountTradeLines
    ?.filter((item) => item?.accountStatus === 'Closed')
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

  const score = cibilData.totalInstallments - cibilData.bouncedDpds;
  const statusStyle =
    score < 3
      ? 'bg-green-50 text-green-700 outline-green-600'
      : score < 6
      ? 'bg-yellow-0 text-yellow-900 outline-yellow-600'
      : 'bg-red-50 text-amber-800 outline-red-600';
  return (
    <DetailsTemplate
      heading="Payment history"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="relative  flex-col justify-between">
        <div className="flex flex-col gap-7">
          <SummaryCard
            heading={'Overall payment history'}
            status={score < 3 ? 'Excellent' : score < 6 ? 'Avarage' : 'Poor'}
            statusStyle={statusStyle}
            stats={[
              {
                label:
                  cibilData?.bouncedDpds === cibilData?.totalInstallments
                    ? 'No late payments'
                    : 'Total payments',
                value: `${score} / ${cibilData?.totalInstallments}`,
              },
              {
                label: 'Delayed payments',
                value: cibilData?.bouncedDpds || '---',
              },
            ]}
          />
          <KeyFactor heading={'Active accounts'} listData={activeListData} />
          <KeyFactor heading={'Closed accounts'} listData={closedListData} />
        </div>

        {bottomSheet && (
          <>
            <div className="fixed inset-0 bg-black-10 bg-opacity-50" />
            <div className="fixed bottom-0 left-0 z-50 w-full">
              <BottomSheet
                heading={
                  TitleCaseCapitalize(bottomSheetData?.acctType) || '---'
                }
                toggleSupplierModal={() => {
                  setBottomSheet(false);
                  setBottomSheetData(null);
                }}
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
                        value: bottomSheetData?.acctStartDate || '---',
                      },
                      {
                        id: 2,
                        label: 'End date',
                        value: bottomSheetData?.closedDt || '---',
                      },
                      {
                        id: 3,
                        label: 'Credit limit',
                        value: bottomSheetData?.creditLimit,
                      },
                      {
                        id: 4,
                        label: 'Used limit',
                        value:
                          bottomSheetData.currentBal -
                            bottomSheetData.creditLimit || '---',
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
      </div>
    </DetailsTemplate>
  );
};

export default PaymentHistoryPage;
