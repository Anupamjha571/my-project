import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Header from '@/components/header';
import Loader from '@/components/loader';
import LoanDocumentationPending from '@/components/loans-review-components/loanDocumentationPending';
import LoanMsgBanner from '@/components/loans-review-components/loanMsgBanner';
import useNewHttp from '@/hooks/useNewHttp';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import {
  GET_PROFILE_DATA,
  NOTIFICATION_LEADS,
  SCHEDULE_PAYMENTS,
} from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { convertToTitleCase } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

import Card from '../loans-review-components/card';
import BouncePaymentsCards from './bounce-payments';
import PendingPayments from './pending-payments';

interface UiProps {
  productType?: string;
  hideHeader?: boolean;
}
interface Wallet {
  id?: string;
  userId?: string;
  creditLimit: number;
  availableCredit: number;
  productType: string;
}
interface Profile {
  id: string;
  productType: string;
  logo: string;
  cta: string;
  title: string;
  subtitle: string;
  wallet: Wallet;
}
interface LimitDataType {
  pendingProfiles: Profile[];
  activeProfiles: Profile[];
  wallet?: Wallet;
}

const SectionLayout = ({ heading, children }) => (
  <section className="flex flex-col gap-3 bg-white-0 p-4">
    <header className="text-sm font-medium">{heading}</header>
    <div className="flex flex-col gap-2">{children}</div>{' '}
  </section>
);

const ProfilesUi: React.FC<UiProps> = ({ productType, hideHeader }) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [errorGetProfiles, loaderGetProfiles, sendGetProfileReq] = useNewHttp();
  const [errorGetBouncePay, loaderGetBouncePay, sendGetBouncePay] =
    useNewHttp();
  const [errorGetSchedulePay, loaderGetSchedulePay, sendGetSchedulePay] =
    useNewHttp();
  const pathName = usePathname();
  const [productName, setProductName] = useState('');
  const [limitData, setLimitData] = useState<LimitDataType | null>(null);
  const [bounceRepayments, setBounceRepayments] = useState([1]);
  const [pendingPayments, setPendingPayments] = useState([1]);

  async function getProfileRes(profileData: any) {
    setLimitData(profileData?.payload);
  }

  function getProfilesData(name: string) {
    if (typeof sendGetProfileReq === 'function') {
      sendGetProfileReq(
        `${GET_PROFILE_DATA}?accountId=${
          cookies.accountId || cookies.userId
        }&productType=${name || productType || ''}`,
        'GET',
        null,
        getProfileRes
      );
    }
  }

  const getNotificationData = async () => {
    const url = attachParams(NOTIFICATION_LEADS, {
      accId: cookies?.userId || cookies?.accountId,
      type: 'REPAYMENT_BOUNCED',
    });
    sendGetBouncePay(url.href, 'GET', null, async (data: any) =>
      setBounceRepayments(data?.payload)
    );
  };

  const getSchedulePayments = async () => {
    const url = attachParams(SCHEDULE_PAYMENTS, {
      accId: cookies.accountId || cookies.userId || '',
      userId: cookies.accountId || cookies.userId || '',
      page: 0,
      size: 5,
    });
    sendGetSchedulePay(url.href, 'GET', null, async (data: any) =>
      setPendingPayments(data?.payload?.content)
    );
  };

  useEffect(() => {
    if (pathName && (cookies.userId || cookies.accountId)) {
      const name = pathName?.split('/')?.[2];
      setProductName(name || '');
      getProfilesData(name || '');
      getNotificationData();
      getSchedulePayments();
    }
  }, [pathName, cookies.accountId, cookies.userId]);

  const pendingProfiles = limitData?.pendingProfiles;
  const activeProfiles = limitData?.activeProfiles;
  const walletData = limitData?.wallet;

  const loader = loaderGetProfiles || loaderGetBouncePay;

  return (
    <>
      {loader ? (
        <div className="flex h-screen items-center justify-center">
          <Loader />
        </div>
      ) : (
        <div className="text-black-1000">
          {!isDesktopView && !hideHeader && (
            <Header
              headerText={productName ? convertToTitleCase(productName) : ''}
            />
          )}

          {pendingProfiles && pendingProfiles?.length > 0 && (
            <div className="bg-gray-c2">
              <LoanDocumentationPending
                totalSteps={pendingProfiles?.length}
                data={pendingProfiles}
                activeProfiles={activeProfiles}
              />
            </div>
          )}

          {bounceRepayments?.length ? (
            <SectionLayout
              heading={`Overdue loan repayments (${bounceRepayments?.length})`}
            >
              {bounceRepayments?.map((ele, i) => (
                <BouncePaymentsCards data={bounceRepayments} key={i} />
              ))}
            </SectionLayout>
          ) : null}

          {activeProfiles && activeProfiles?.length > 0 ? (
            <>
              {/* <OverAllLimit data={walletData} /> */}

              <SectionLayout heading={'Ongoing limits'}>
                <Card data={activeProfiles} />
              </SectionLayout>
            </>
          ) : (
            <LoanMsgBanner />
          )}

          {pendingPayments?.length ? (
            <SectionLayout
              heading={`Due for repayment (${pendingPayments?.length})`}
            >
              <PendingPayments data={pendingPayments} />
            </SectionLayout>
          ) : null}
        </div>
      )}
    </>
  );
};

export default ProfilesUi;
