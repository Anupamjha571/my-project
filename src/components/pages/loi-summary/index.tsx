import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import useNewHttp from '@/hooks/useNewHttp';
import {
  BASIC_TOKEN,
  UPDATE_LOI_STATUS,
  USER_PROFILE_SAVE,
} from '@/utils/APIConstant';
import { formatObBoardingBody } from '@/utils/helper';
import type { OnBoardingCardProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const LoiSummary: React.FC<OnBoardingCardProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(['userId']);
  const [loanData, setLoanData] = useState({});
  const [checkbox, setCheckbox] = useState(false);
  const [_, loading, setGetLoiPath] = useNewHttp();
  const [errorSubmitAPI, LoaderSubmitAPI, sendSubmitApi] = useNewHttp();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const response = data?.payload?.loiSummary;
    const renderData = {
      'Financial Partner':
        response?.financialPartnerName !== null
          ? response?.financialPartnerName
          : '-',
      'Borrower Name': response?.borrowerName || '-',
      'Loan Amount':
        response?.loanAmount !== null ? `Rs. ${response?.loanAmount}` : '0',
      'Tenure (Months)': response?.tenure || '0',
      'Interest Rate':
        response?.interestRate !== null ? `${response?.interestRate}%` : '0%',
      'Processing Fee (One Time)':
        response?.processingFee !== null ? `${response?.processingFee}%` : '0%',
      APR: response?.apr !== null ? `${response?.apr}%` : '0%',
      'Debit Frequency': response?.durationType || '-',
      'Penal Interest':
        response?.penalInterest !== null ? `${response?.penalInterest}%` : '0%',
      Security: response?.primarySecurity || '-',
      'Guarantee Personal': response?.guaranteePersonal || '-',
      'Security Cheques': response?.securityCheques || '-',
      'Business Covenants': response?.businessCovenants || '-',
      'Repayment Frequency': response?.paymentDurationOptions
        ? response?.paymentDurationOptions.join(' ,')
        : '-',
      'Business Type': response?.businessType || '-',
      'Business Category': response?.businessCategory || '-',
      'Liability Days': response?.liabilityInterestDays || '0',
    };
    setLoanData(renderData);
  }, [data?.payload?.loiSummary]);

  async function getPostRes(apiRes: any) {
    if (apiRes?.payload?.nextPageId) {
      await router.replace({
        pathname: `/on-boarding`,
        query: { pageId: '' },
      });
      toast.success('Consent Submitted Successfully');
    }
    if (apiRes?.errorMessage) toast.error(apiRes?.errorMessage);
  }

  const handleClick = () => {
    if (!checkbox) {
      toast.error(
        'Please select the check box for accepting loan key fact statement'
      );
      return;
    }
    setLoader(true);
    const updateUrl = attachParams(UPDATE_LOI_STATUS, {
      status: 'Accepted',
      userId: cookies?.userId,
    });

    async function getLoiData(submitData: any) {
      const body = {
        data: null,
        pageId: data?.payload?.page?.id,
        pageCategory: data?.payload?.page?.category,
        staticPageRes: submitData,
      };

      sendSubmitApi?.(
        `${USER_PROFILE_SAVE}${cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    }
    setGetLoiPath?.(
      updateUrl.href,
      'PATCH',
      null,
      getLoiData,
      null,
      BASIC_TOKEN
    );
  };

  const submitHandler = (submitData) => {
    if (loader) return;
    const updatedObject = formatObBoardingBody(submitData, fields);
    const body = {
      data: updatedObject,
      pageId: data?.payload?.page?.id,
      pageCategory: data?.payload?.page?.category,
    };
  };

  return (
    <div className="mt-4">
      <div className="text-black-10">
        {Object.keys(loanData).map((el, index) => {
          return (
            <div key={index} className="mb-2 flex justify-between pb-2 text-sm">
              <div className="text-xs font-normal"> {el}</div>
              <div className="text-right text-xs font-semibold">
                {loanData[el] || '-'}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center">
        <input
          id="loanCheckbox"
          type="checkbox"
          value=""
          onClick={() => setCheckbox(!checkbox)}
          className="size-4 cursor-pointer rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-800 dark:focus:ring-blue-600"
        />
        <label
          htmlFor="loanCheckBox"
          className="ml-2 text-sm font-normal text-black-10"
        >
          I accept above loan letter of Intent
        </label>
      </div>
      <div className="my-4 flex justify-end">
        <Button
          btnName="Proceed"
          btnType={checkbox ? 'primary' : 'secondary'}
          className="!w-1/3"
          onClick={handleClick}
        />
      </div>
    </div>
  );
};

export default LoiSummary;
