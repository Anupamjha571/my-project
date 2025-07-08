import React, { useState } from 'react';

import BottomSheet from '@/components/bottomSheet';
import CreditCard from '@/components/credit-score/CreditCard';
import KeyFactor from '@/components/credit-score/key-factor';
import PaymentHistoryCalender from '@/components/credit-score/Payment-history-calender';
import SummaryCard from '@/components/credit-score/SummaryCard';
import { useCibil } from '@/context/CibilContext';
import CreditCardSvg from '@/public/credit-card.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import {
  calculateYearsFromToday,
  formatCurrency,
  getOldestDate,
  TitleCaseCapitalize,
} from '@/utils/helper';
import type { BottomSheetData } from '@/utils/interfaceConstants';

const CreditAge = () => {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [bottomSheetData, setBottomSheetData] =
    useState<BottomSheetData | null>(null);

  const { cibilData } = useCibil();

  // useEffect(() => {
  //   if (!cibilData) {
  //     router.replace('/cibil');
  //   }
  // }, [cibilData]);

  if (!cibilData)
    return (
      <div className="flex h-screen w-full items-center justify-center">
        No data found!
      </div>
    );
  const activeListData = cibilData.accountTradeLines
    ?.filter((item: any) => item?.accountStatus === 'Active')
    .map((ele: any) => {
      return {
        id: 1,
        label: TitleCaseCapitalize(ele?.acctType),
        subLabel: TitleCaseCapitalize(ele?.creditGrantor),
        percent: `${calculateYearsFromToday(ele?.paymentStartDt)} yrs`,
        img: CreditCardSvg,
        onClick: () => {
          setBottomSheet(true);
          setBottomSheetData(ele);
        },
      };
    });

  const getTotalAge = () => {
    const allPaymentDatesArray = cibilData.accountTradeLines
      ?.map((item: any) => item?.paymentStartDt)
      ?.filter(
        (date: string) => date && !Number.isNaN(new Date(date).getTime())
      );

    if (!allPaymentDatesArray || allPaymentDatesArray.length === 0) {
      return 'N/A';
    }

    const oldestAcct = getOldestDate(allPaymentDatesArray);
    return calculateYearsFromToday(oldestAcct);
  };

  return (
    <DetailsTemplate
      heading="Credit age"
      creditScore={true}
      headerBottomMargin="mb-0"
    >
      <div className="mb-7">
        <SummaryCard
          heading={'Total credit age'}
          // status="-"
          stats={[
            {
              label: 'Total age',
              value: `${getTotalAge()}yrs`,
            },
            {
              label: 'Lifetime accounts',
              value: cibilData.accountSummaries?.noOfAccounts ?? '-',
            },
            {
              label: 'Active accounts',
              value: cibilData.accountSummaries?.activeAccounts ?? '-',
            },
          ]}
        />
      </div>
      <KeyFactor heading={'Active accounts'} listData={activeListData} />
      {bottomSheet && bottomSheetData ? (
        <>
          <div className="fixed inset-0 bg-black-10/50" />
          <div className="fixed bottom-0 left-0 z-50 w-full">
            <BottomSheet
              heading={TitleCaseCapitalize(bottomSheetData.acctType)}
              toggleSupplierModal={() => setBottomSheet(false)}
            >
              <CreditCard
                data={{
                  heading: TitleCaseCapitalize(bottomSheetData.acctType),
                  subHeading: TitleCaseCapitalize(
                    bottomSheetData.creditGrantor
                  ),
                  status: bottomSheetData.accountStatus,
                  stats: [
                    {
                      id: 1,
                      label: 'Start date',
                      value: bottomSheetData.paymentStartDt || '-',
                    },
                    {
                      id: 2,
                      label: 'End date',
                      value: bottomSheetData.closedDt || '-',
                    },
                    {
                      id: 3,
                      label: 'Disbursed Amount',
                      value: `₹${formatCurrency(
                        bottomSheetData.disbursedAmt ?? '-'
                      )}`,
                    },
                    {
                      id: 4,
                      label: 'Current Balance',
                      value: `₹${formatCurrency(
                        bottomSheetData.currentBal ?? '-'
                      )}`,
                    },
                  ],
                }}
                statusStyle={
                  bottomSheetData.accountStatus === 'Active'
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
                    chartData={bottomSheetData.paymentHistory}
                  />
                </div>
              </div>
            </BottomSheet>
          </div>
        </>
      ) : (
        bottomSheet && (
          <>
            <div className="fixed inset-0 bg-black-10/50" />
            <div className="fixed bottom-0 left-0 z-50 w-full">
              <BottomSheet>
                <h1 className="flex items-center justify-center p-10 text-sm">
                  No data available!
                </h1>
              </BottomSheet>
            </div>
          </>
        )
      )}
    </DetailsTemplate>
  );
};

export default CreditAge;
