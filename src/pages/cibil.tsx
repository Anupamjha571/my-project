import React, { useEffect } from 'react';

import CreditScoreForm from '@/components/credit-score/CreditScoreForm';
import DetailsTemplate from '@/templates/DetailsTemplate';
import { useUserData } from '@/context/UserDataContext';
import Loader from '@/components/loader';

const Cibil = () => {
  const userData: any = useUserData();
  useEffect(() => {
    if (typeof window !== undefined) {
      localStorage.removeItem('cibilData');
    }
  }, []);
  console.log(userData);
  if (userData?.loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader />
      </div>
    );
  }
  return (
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
  );
};

export default Cibil;
