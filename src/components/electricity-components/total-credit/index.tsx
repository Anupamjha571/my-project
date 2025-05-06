import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';

import InProcess from '@/components/inProcess';
import Loader from '@/components/loader';
import ProgressBar from '@/components/progress-bar';
import { MERCHANT_V2 } from '@/utils/APIConstant';
import {
  callFlutterHandlers,
  formatCurrency,
  redirectToExternalWebsite,
} from '@/utils/helper';

const TotalCredit = ({
  route,
  URL,
  btnTitle,
  show,
  userData,
  process,
  partiallyComp,
  isLoadingStepApi,
  loanDocument,
  stepData,
  onPaySync,
}: any) => {
  const [loader, setLoader] = useState(false);
  const router = useRouter();
  const progressGraph = useMemo(
    () =>
      100 -
      Math.round((userData?.availableCredit / userData?.creditLimit) * 100),
    [userData?.availableCredit, userData?.creditLimit]
  );

  useEffect(() => {
    if (!userData) {
      setLoader(true);
    } else {
      setLoader(false);
    }
  }, [userData]);

  const loanAppContainer = `${
    show && btnTitle && 'mb-3'
  } rounded bg-gradient-to-r from-blue-800 to-[#3757AF] text-white-0 shadow-shadow-10`;

  return (
    <>
      {isLoadingStepApi ? (
        <div className='flex justify-center p-12'>
          <Loader />
        </div>
      ) : (
        <div className='relative'>
          {partiallyComp ? (
            <div className={loanAppContainer}>
              <div>
                <div className='text-left text-sm font-normal'>
                  Loan Application
                </div>
                <div className='text-left text-sm font-normal'>
                  Partially Completed
                </div>
              </div>
              {show && btnTitle && (
                <button
                  className='btn-outline btn mt-3 w-full rounded border-white-0 px-7 font-medium text-white-0'
                  onClick={() => {
                    if (localStorage.getItem('version') === 'v2') {
                      router.push(
                        `${MERCHANT_V2}/auth?userId=${localStorage.getItem(
                          'id'
                        )}&token=${localStorage.getItem('token')}`
                      );
                      return;
                    }
                    if (stepData?.payload?.data?.lenderStepEnable) {
                      redirectToExternalWebsite(stepData);
                      return;
                    }
                    router.push(
                      route && URL
                        ? {
                            pathname: `/${route}`,
                            query: { URL, LOAN_DOCUMENTATION: loanDocument },
                          }
                        : route
                    );
                  }}
                >
                  {btnTitle}
                </button>
              )}
            </div>
          ) : (
            ''
          )}
          {partiallyComp ? (
            ''
          ) : process ? (
            <InProcess />
          ) : (
            <div>
              <div className='text-black-c1'>
                <h1 className='text-xs font-normal'>Total limit left</h1>
                <p className='!mt-2 !mb-0 text-xs'>
                  <span className='text-sm font-medium'>
                    &#8377; {formatCurrency(userData?.creditLimit)}
                  </span>{' '}
                  of &#8377; {formatCurrency(userData?.availableCredit)}
                </p>
              </div>
              <ProgressBar bgColor={'#1AA06B'} progress={progressGraph} />
              {show && btnTitle ? (
                <button
                  className='h-[44px] min-w-full rounded border border-blue-900 bg-blue-900 px-7 text-sm font-medium text-white-0 transition-transform'
                  onClick={async () => {
                    if (localStorage.getItem('version') === 'v2') {
                      router.push(
                        `${MERCHANT_V2}/auth?userId=${localStorage.getItem(
                          'id'
                        )}&token=${localStorage.getItem('token')}`
                      );
                      return;
                    }
                    if (stepData?.payload?.data?.lenderStepEnable) {
                      redirectToExternalWebsite(stepData);
                      return;
                    }
                    if (route === 'eNach' && window.flutter_inappwebview) {
                      callFlutterHandlers({ digioUrl: URL });
                      return;
                    }
                    if (route === 'eNach' && window?.ReactNativeWebView) {
                      window?.ReactNativeWebView?.postMessage(
                        JSON.stringify({
                          message: 'ENACH',
                          data: {
                            status: 'initiated',
                            url: URL,
                            id:
                              router?.query?.userId ||
                              localStorage.getItem('id'),
                            token: localStorage.getItem('token'),
                          },
                        })
                      );
                      return;
                    }
                    router.push(
                      route && URL
                        ? {
                            pathname: `/${route}`,
                            query: {
                              URL,
                              LOAN_DOCUMENTATION: loanDocument,
                            },
                          }
                        : route
                    );
                  }}
                >
                  {btnTitle}
                </button>
              ) : (
                <button
                  className='h-[44px] min-w-full rounded border border-blue-900 bg-blue-900 px-7 text-sm font-medium text-white-0 transition-transform'
                  onClick={onPaySync}
                >
                  Pay Sync
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default TotalCredit;
