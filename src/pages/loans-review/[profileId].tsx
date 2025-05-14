import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Header from '@/components/header';
import Loader from '@/components/loader';
import LoanDocumentationPending from '@/components/loans-review-components/loanDocumentationPending';
import LoanMsgBanner from '@/components/loans-review-components/loanMsgBanner';
import useNewHttp from '@/hooks/useNewHttp';
import { GET_PROFILE_DATA } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { convertToTitleCase } from '@/utils/helper';

import Card from '../../components/loans-review-components/card';
import OverAllLimit from '../../components/loans-review-components/over-all-limit';

const Profiles = () => {
  const [cookies, setCookie] = useCookies(CookieNames);
  const [errorGetProfiles, loaderGetProfiles, sendGetProfileReq] = useNewHttp();
  const pathName = usePathname();
  const [productName, setProductName] = useState('');
  const [limitData, setLimitData] = useState(null);

  async function getProfileRes(profileData) {
    setLimitData(profileData?.payload);
  }

  function getProfilesData(name: string) {
    sendGetProfileReq(
      `${GET_PROFILE_DATA}?accountId=${cookies.accountId}&productType=${name}`,
      'GET',
      null,
      getProfileRes
    );
  }
  useEffect(() => {
    if (pathName) {
      const name = pathName?.split('/')?.[2];
      setProductName(name || '');
      getProfilesData(name || '');
    }
  }, [pathName]);

  return (
    <>
      {loaderGetProfiles ? (
        <div className="flex h-screen items-center justify-center">
          <Loader />
        </div>
      ) : (
        <div className="text-black-1000">
          <Header
            headerText={productName ? convertToTitleCase(productName) : ''}
          />
          {limitData?.pendingProfiles?.length > 0 && (
            <div className="bg-gray-c2">
              <LoanDocumentationPending
                totalSteps={limitData?.pendingProfiles?.length}
                data={limitData?.pendingProfiles}
              />
            </div>
          )}
          {limitData?.activeProfiles?.length > 0 ? (
            <div>
              <OverAllLimit data={limitData?.wallet} />

              <div className="flex flex-col gap-3 bg-white-0 p-4">
                <header className="text-sm font-medium">
                  Ongoing limits ({limitData?.activeProfiles?.length}){' '}
                </header>
                <div className="flex flex-col gap-2">
                  <Card data={limitData?.activeProfiles} />
                </div>
              </div>
            </div>
          ) : (
            <LoanMsgBanner />
          )}
        </div>
      )}
    </>
  );
};

export default Profiles;
