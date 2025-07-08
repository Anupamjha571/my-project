/* eslint-disable no-nested-ternary */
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

type StatItem = {
  id: string;
  label: string;
  value: string | number;
};

type CreditCardData = {
  heading: string;
  subHeading: string;
  status: string;
  stats: StatItem[];
};
type BottomSheetData = {
  acctType: string;
  creditGrantor?: string;
  accountStatus?: string;
  paymentStartDt?: string;
  closedDt?: string;
  creditLimit?: number;
  currentBal?: number;
  paymentHistory?: [];
  disbursedAmt?: number;
};
const PaymentHistoryPage = () => {
  const [bottomSheet, setBottomSheet] = useState(false);
  const [bottomSheetData, setBottomSheetData] =
    useState<BottomSheetData | null>(null);
  const [activeTab, setActiveTab] = useState('All');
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
  const getFilteredAccounts = (status: string) => {
    return (cibilData.accountTradeLines || [])
      .filter((item: any) => {
        const acctType = item?.acctType?.toUpperCase() || '';
        const isStatusMatch = item?.accountStatus === status;

        if (activeTab === 'All') return isStatusMatch;

        if (activeTab === 'Credit cards') {
          return (
            isStatusMatch &&
            acctType.includes('CARD') &&
            acctType !== 'KISAN CREDIT CARD'
          );
        }

        return (
          isStatusMatch ||
          (acctType === 'KISAN CREDIT CARD' && !acctType.includes('CARD'))
        );
      })
      .map((ele: any, i: number) => ({
        id: i + 1,
        label: TitleCaseCapitalize(ele?.acctType),
        subLabel: TitleCaseCapitalize(ele?.creditGrantor),
        img: CreditCardSvg,
        onClick: () => {
          setBottomSheet(true);
          setBottomSheetData(ele);
        },
      }));
  };

  const successfullPayments = () => {
    if (
      typeof cibilData.totalInstallments !== 'number' ||
      typeof cibilData.bouncedDpds !== 'number'
    )
      return '-';
    return cibilData.totalInstallments - cibilData.bouncedDpds;
  };

  const stats = [
    {
      label:
        cibilData.bouncedDpds === cibilData.totalInstallments
          ? 'No late payments'
          : 'Total payments',
      value: `${successfullPayments()} / ${cibilData.totalInstallments}`,
    },
    {
      label: 'Delayed payments',
      value: cibilData.bouncedDpds ?? '-',
    },
  ];

  const repaymentStatus = (totalInstallments: number, bouncedDpds: number) => {
    const isValid =
      typeof totalInstallments === 'number' &&
      typeof bouncedDpds === 'number' &&
      totalInstallments > 0;

    if (!isValid) return '-';
    const successRatio = (totalInstallments - bouncedDpds) / totalInstallments;

    return successRatio >= 0.95
      ? {
          status: 'Excellent',
          style: 'bg-green-50 text-green-700 outline-green-600',
        }
      : successRatio >= 0.8
      ? {
          status: 'Average',
          style: 'bg-yellow-50 text-yellow-900 outline-yellow-600',
        }
      : {
          status: 'Poor',
          style: 'bg-red-50 text-amber-800 outline-red-600',
        };
  };

  const creditCardData: CreditCardData = {
    heading: TitleCaseCapitalize(bottomSheetData?.acctType || ''),
    subHeading: TitleCaseCapitalize(bottomSheetData?.creditGrantor || ''),
    status: bottomSheetData?.accountStatus || '-',
    stats: bottomSheetData
      ? [
          {
            id: '1',
            label: 'Start date',
            value: bottomSheetData.paymentStartDt || '-',
          },
          {
            id: '2',
            label: 'End date',
            value: bottomSheetData.closedDt || '-',
          },
          {
            id: '3',
            label: 'Disbursed Amount',
            value:
              typeof bottomSheetData.disbursedAmt === 'number'
                ? `₹${formatCurrency(bottomSheetData.disbursedAmt)}`
                : '-',
          },
          {
            id: '4',
            label: 'Current Balance',
            value:
              typeof bottomSheetData.currentBal === 'number'
                ? `₹${formatCurrency(bottomSheetData.currentBal)}`
                : '-',
          },
        ]
      : [],
  };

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
            status={
              repaymentStatus(
                cibilData.totalInstallments,
                cibilData.bouncedDpds
              )?.status
            }
            statusStyle={
              repaymentStatus(
                cibilData.totalInstallments,
                cibilData.bouncedDpds
              )?.style
            }
            stats={stats}
          />
          <KeyFactor
            heading={'Active accounts'}
            listData={getFilteredAccounts('Active')}
            tabs={['All', 'Credit cards', 'Loans']}
            setActiveTab={setActiveTab}
            activeTab={activeTab}
          />
          <KeyFactor
            heading={'Closed accounts'}
            listData={getFilteredAccounts('Closed')}
            setActiveTab={setActiveTab}
            activeTab={activeTab}
          />
        </div>

        {bottomSheet && bottomSheetData ? (
          <>
            <div className="fixed inset-0 bg-black-10/50" />
            <div className="fixed bottom-0 left-0 z-50 w-full">
              <BottomSheet
                heading={
                  (bottomSheetData &&
                    TitleCaseCapitalize(bottomSheetData.acctType)) ||
                  '-'
                }
                toggleSupplierModal={() => {
                  setBottomSheet(false);
                  setBottomSheetData(null);
                }}
              >
                <CreditCard
                  data={creditCardData}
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
                <BottomSheet
                  heading={''}
                  toggleSupplierModal={() => {
                    setBottomSheet(false);
                    setBottomSheetData(null);
                  }}
                >
                  <div className="flex h-64 items-center justify-center">
                    <h1>No data available!</h1>
                  </div>
                </BottomSheet>
              </div>
            </>
          )
        )}
      </div>
    </DetailsTemplate>
  );
};

export default PaymentHistoryPage;
