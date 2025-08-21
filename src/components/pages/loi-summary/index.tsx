import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import Button from '@/components/Button';
import Loader from '@/components/loader';
import useNewHttp from '@/hooks/useNewHttp';
import { UPDATE_LOI_STATUS, USER_PROFILE_SAVE } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { convertToTitleCase } from '@/utils/helper';
import type { OnBoardingProps } from '@/utils/interfaceConstants';
import { attachParams } from '@/utils/urlHelper';

const summaryDetailsHeaders: any = {
  lenderName: 'Financial Partner',
  borrowerName: 'Borrower Name',
  loanAmount: 'Loan Amount',
  tenure: 'Tenure (Months)',
  interestRate: 'Interest Rate',
  processingFee: 'Processing Fee (One Time)',
  apr: 'APR',
  durationType: 'Debit Frequency',
  penalInterest: 'Penalty Interest',
  primarySecurity: 'Security',
  securityCheques: 'Security Cheques',
  businessCovenants: 'Business Covenants',
  paymentDurationOptions: 'Repayment Frequency (In Days)',
  // businessType: 'Business Type',
  // businessCategory: 'Business Category',
  // liabilityInterestDays: 'Liability Days',
};

const LoiSummary: React.FC<OnBoardingProps> = ({ data }) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [loanData, setLoanData] = useState({});
  const [checkbox, setCheckbox] = useState(false);
  const [_, loading, setGetLoiPath] = useNewHttp();
  const [errorSubmitAPI, LoaderSubmitAPI, sendSubmitApi] = useNewHttp();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const response: any = data?.payload?.loiSummary;
    const renderData = Object.keys(summaryDetailsHeaders || {}).reduce(
      (acc: any, cur) => {
        if (Array.isArray(response?.[cur])) {
          acc[summaryDetailsHeaders?.[cur]] = response?.[cur].join(' ,') || '-';
        } else if (
          ['penalInterest', 'apr', 'processingFee', 'interestRate'].some(
            (ele) => ele === cur
          )
        ) {
          acc[summaryDetailsHeaders?.[cur]] = `${response?.[cur] || '0'}%`;
        } else if (
          ['liabilityInterestDays', 'loanAmount', 'tenure'].some(
            (ele) => ele === cur
          )
        ) {
          acc[summaryDetailsHeaders?.[cur]] = `${response?.[cur] || '0'}`;
        } else if (response?.[cur]) {
          acc[summaryDetailsHeaders?.[cur]] = response?.[cur];
        }
        return acc;
      },
      {}
    );
    // const renderData = {
    //   'Financial Partner':
    //     response?.lenderName !== null || response?.lenderName !== undefined
    //       ? response?.lenderName
    //       : '-',
    //   'Borrower Name': response?.borrowerName || '-',
    //   'Loan Amount':
    //     response?.loanAmount !== null || response?.loanAmount !== undefined
    //       ? `Rs. ${response?.loanAmount}`
    //       : '0',
    //   'Tenure (Months)': response?.tenure || '0',
    //   'Interest Rate':
    //     response?.interestRate !== null || response?.interestRate !== undefined
    //       ? `${response?.interestRate}%`
    //       : '0%',
    //   'Processing Fee (One Time)':
    //     response?.processingFee !== null ||
    //     response?.processingFee !== undefined
    //       ? `${response?.processingFee}%`
    //       : '0%',
    //   APR:
    //     response?.apr !== null || response?.apr !== undefined
    //       ? `${response?.apr}%`
    //       : '0%',
    //   'Debit Frequency': response?.durationType || '-',
    //   'Penal Interest':
    //     response?.penalInterest !== null ||
    //     response?.penalInterest !== undefined
    //       ? `${response?.penalInterest}%`
    //       : '0%',
    //   Security: response?.primarySecurity || '-',
    //   'Guarantee Personal': response?.guaranteePersonal || '-',
    //   'Security Cheques': response?.securityCheques || '-',
    //   'Business Covenants': response?.businessCovenants || '-',
    //   'Repayment Frequency': response?.paymentDurationOptions
    //     ? response?.paymentDurationOptions.join(' ,')
    //     : '-',
    //   'Business Type': response?.businessType || '-',
    //   'Business Category': response?.businessCategory || '-',
    //   'Liability Days': response?.liabilityInterestDays || '0',
    // };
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
    if (loader || LoaderSubmitAPI || loading) return;
    setLoader(true);
    const updateUrl = attachParams(UPDATE_LOI_STATUS, {
      status: 'Accepted',
      userId: cookies?.profileId || cookies?.userId,
    });

    async function getLoiData(submitData: any) {
      setLoader(false);
      if (submitData?.errorMessage) {
        toast.error(submitData?.errorMessage);
        return;
      }

      const body = {
        data: null,
        pageId: data?.payload?.pageId,
        pageCategory: data?.payload?.page?.category,
        staticPageRes: submitData,
        prvPageId: data?.payload?.page?.prvPageId,
      };

      sendSubmitApi?.(
        `${USER_PROFILE_SAVE}${cookies?.profileId || cookies?.userId}`,
        'POST',
        body,
        getPostRes
      );
    }
    setGetLoiPath?.(updateUrl.href, 'PATCH', null, getLoiData);
  };

  const loaders = loader || LoaderSubmitAPI || loading;

  return (
    <div className="relative">
      {loaders && (
        <div className="absolute left-2/4 top-2/4">
          <Loader />
        </div>
      )}
      <div className={`mt-4 pb-10 ${loaders && 'opacity-25'}`}>
        <div className="text-black-10">
          {Object.keys(loanData).map((el, index) => {
            return (
              <div
                key={index}
                className="mb-2 flex justify-between pb-2 text-sm"
              >
                <div className="text-xs font-normal"> {el}</div>
                <div className="text-right text-xs font-semibold">
                  {loanData[el] || '-'}
                </div>
              </div>
            );
          })}

          {Object.keys(data?.payload?.loiSummary?.productAttribute || {}).map(
            (el, index) => {
              return (
                <div
                  key={index}
                  className="mb-2 flex justify-between pb-2 text-sm"
                >
                  <div className="text-xs font-normal">
                    {el ? convertToTitleCase(el) : ''}
                  </div>
                  <div className="text-right text-xs font-semibold">
                    {data?.payload?.loiSummary?.productAttribute[el] || '-'}
                  </div>
                </div>
              );
            }
          )}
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
            formBtn={true}
          />
        </div>
      </div>
    </div>
  );
};

export default LoiSummary;
