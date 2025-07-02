import React from 'react';

import CreditScoreForm from '@/components/credit-score/CreditScoreForm';
import DetailsTemplate from '@/templates/DetailsTemplate';

const Cibil = () => {
  // localStorage.removeItem('cibilData');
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
