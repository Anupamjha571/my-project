import Head from 'next/head';
import React, { useEffect } from 'react';

import CreditScoreForm from '@/components/credit-score/CreditScoreForm';
import Loader from '@/components/loader';
import { useUserData } from '@/context/UserDataContext';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { META_TITLE } from '@/utils/constants';

const Cibil = () => {
  const userData: any = useUserData();
  useEffect(() => {
    if (typeof window !== undefined) {
      localStorage.removeItem('cibilData');
    }
  }, []);
  if (userData?.loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader />
      </div>
    );
  }
  return (
    <div>
      <Head>
        <title>{META_TITLE.CIBIL}</title>
      </Head>
      <DetailsTemplate
        heading={'Credit score'}
        paddingX={'px-0'}
        paddingY={'py-0'}
        headerBottomMargin={'mb-0'}
      >
        <CreditScoreForm
          fullName={userData?.userData?.fullName}
          dob={userData?.userData?.dob}
          pan={userData?.userData?.panNumber}
        />
      </DetailsTemplate>
    </div>
  );
};

export default Cibil;
