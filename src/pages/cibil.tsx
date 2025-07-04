import React, { useEffect } from 'react';

import CreditScoreForm from '@/components/credit-score/CreditScoreForm';
import DetailsTemplate from '@/templates/DetailsTemplate';

const Cibil = () => {
  useEffect(() => {
    if (typeof window !== undefined) {
      localStorage.removeItem('cibilData');
    }
  }, []);
  return (
    <DetailsTemplate
      heading={'Credit score'}
      paddingX={'px-0'}
      paddingY={'py-0'}
      headerBottomMargin={'mb-0'}
    >
      <CreditScoreForm />
    </DetailsTemplate>
  );
};

export default Cibil;
