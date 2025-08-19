/* eslint-disable no-nested-ternary */
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import CreditScoreCard from '@/components/credit-score/CreditScoreCard';
import KeyFactor from '@/components/credit-score/key-factor';
import { useCibil } from '@/context/CibilContext';
import { useUserData } from '@/context/UserDataContext';
import CalenderSvg from '@/public/calender-icon.svg';
import CheckMark from '@/public/checkMark-bg-breen.svg';
import EnquireSvg from '@/public/doc.svg';
import UsageSvg from '@/public/pi-svg.svg';
import WarnSvg from '@/public/warn.svg';
import AgeSvg from '@/public/watch.svg';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { GET_CIBIL } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { calculateWaitTime } from '@/utils/helper';

function CreditScore() {
  const { cibilData, cibilDataLoading, setCibilDataLoading, setCibilData } =
    useCibil();
  const { userData } = useUserData();
  const [cookies] = useCookies(CookieNames);

  const router = useRouter();
  // useEffect(() => {
  //   if (!cibilData) {
  //     router.replace('/cibil');
  //   }
  // }, [cibilData]);

  const getCibilReport = async (
    fullName: string,
    dob: number,
    pan: string,
    id: string
  ) => {
    setCibilDataLoading(true);
    try {
      const res = await FetchApi(
        `${GET_CIBIL}?fullName=${fullName || ''}&dob=${dob || '0'}&pan=${
          pan ? pan.toUpperCase() : ''
        }&userId=${cookies?.userId || cookies?.accountId || id || ''}`,
        'GET',
        {
          Authorization: `Bearer ${cookies?.token}`,
        }
      );

      if (res?.payload?.success) {
        setCibilData({
          ...res?.payload,
          timestamp: res?.timestamp,
        });
      } else if (
        res?.payload?.message ===
        'Authenticate Questionaire comes for this user.'
      ) {
        toast.error(
          'Service is temporarily down for maintenance. Try again after sometime.'
        );
      } else {
        toast.error(res?.payload?.message || 'Something went wrong!');
      }
    } catch (error) {
      setCibilDataLoading(false);
    } finally {
      setCibilDataLoading(false);
    }
  };

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (
      (userData?.fullName && userData?.dob && userData?.pan) ||
      userData?.id
    ) {
      getCibilReport(
        userData?.fullName,
        userData?.dob,
        userData?.pan,
        userData?.id
      );
    }
  }, [cookies, userData]);

  if (cibilDataLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Fetching your credit score...
      </div>
    );
  }

  const listData = [
    {
      id: 1,
      label: 'Payment history',
      img: CalenderSvg,
      // percent: '100%',
      // status: 'Excellent',
      // statusStyle: '',
      onClick: () => router?.push('/payment-history'),
    },
    {
      id: 2,
      label: 'Credit Usage',
      img: UsageSvg,
      // percent: '100%',
      // status: 'Excellent',
      onClick: () => router?.push('/credit-usage'),
    },
    // {
    //   id: 3,
    //   label: 'Credit mix',
    //   img: MixSvg,
    //   // percent: '100%',
    //   // status: 'Excellent',
    //   onClick: () => router?.push('/credit-mix'),
    // },
    {
      id: 3,
      label: 'Credit age',
      img: AgeSvg,
      // percent: '100%',
      // status: 'Excellent',
      onClick: () => router?.push('/credit-age'),
    },
    {
      id: 4,
      label: 'Credit enquiry',
      img: EnquireSvg,
      // percent: '100%',
      // status: 'Excellent',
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
            name={decodeURIComponent(
              cibilData?.name?.replace(/\+/g, ' ') || ''
            )}
            scores={cibilData?.scores}
            paymentStats={[
              {
                label:
                  cibilData?.bouncedDpds > 0
                    ? 'Late payments'
                    : 'No late payments',

                value: cibilData?.bouncedDpds
                  ? `${cibilData?.bouncedDpds} late payments`
                  : '',
                img: cibilData?.bouncedDpds > 0 ? WarnSvg : CheckMark,
              },
              {
                label:
                  cibilData?.overdueAmount > 0
                    ? 'Overdue accounts'
                    : 'No overdue',
                value:
                  cibilData?.overdueAmount > 0
                    ? `${cibilData?.accountSummaries?.overdueAccounts} overdue`
                    : '',
                img: cibilData?.overdueAmount > 0 ? WarnSvg : CheckMark,
              },
            ]}
            waitTime={calculateWaitTime(cibilData?.timestamp)}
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
