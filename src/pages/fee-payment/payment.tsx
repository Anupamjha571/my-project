import DetailsTemplate from '@/templates/DetailsTemplate';
import React from 'react';
import BillFetchSvg from '@/public/bill-fetch.svg';
import { details } from '@/context/DetailsContext';

const Payment = () => {
  const { data, setData } = details();
  console.log('data', data);

  return (
    <DetailsTemplate
      heading={`Education Fees`}
      className={'flex flex-col'}
      img={BillFetchSvg}
      childrenClass={'!overflow-auto !flex !flex-col'}
      // onClick={() => {
      //   selectedInstituteData
      //     ? setSelectedInstituteData(null)
      //     : PaymentStateValue
      //     ? setPaymentStateValue(null)
      //     : router.black;
      // }}
    >
      <header>jbj</header>
    </DetailsTemplate>
  );
};

export default Payment;
