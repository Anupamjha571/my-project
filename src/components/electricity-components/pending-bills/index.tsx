import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import toast from 'react-hot-toast';

import BottomSheet from '@/components/bottomSheet';
import useNewHttp from '@/hooks/useNewHttp';
import { formatHeading } from '@/pages/add-new-bill';
import NoBillSvg from '@/public/no-bill.svg';
import { BILL_FETCH_API } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { capitalize } from '@/utils/helper';

const PendingBills = ({
  apiData,
  setLoader,
}: {
  apiData: {
    opId: string;
    opName: string;
    number: string | undefined;
    lastAmount: string | undefined;
    lastModifiedDate?: any;
    subType?: string;
  }[];
  setLoader: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const [errorPostReq, sendPostReq] = useNewHttp();
  const [noDataFound, setNoDataFound] = useState(false);

  async function getRes(data: any) {
    if (data?.errorMessage) {
      if (
        data?.errorMessage === 'No pending bill found for provided details!' ||
        data?.errorMessage?.includes('no bill due')
      ) {
        setNoDataFound(true);
        return;
      }
      toast.error(data.errorMessage);
      setLoader(false);
      setNoDataFound(false);
      return;
    }
    setNoDataFound(false);
    const pageData = JSON.stringify(data?.payload);
    if (router?.query?.subType === 'FAS_TAG') {
      router.push(
        `/bbps-payment/fast-tag?data=${pageData}&subTy=${router?.query?.subType}`
      );
      return;
    }
    await router.push(
      `/bill-fetch?data=${pageData}&subTy=${router?.query?.subType}`
    );
    setLoader(false);
  }

  useEffect(() => {
    if (errorPostReq) setLoader(false);
  }, [errorPostReq]);

  const redirectionHandler = async (data: string, subType: string) => {
    setLoader(true);
    const parsedData = JSON.parse(data);
    const body = {
      opId: parsedData?.opId,
      fields: parsedData?.fields,
      subType,
    };
    sendPostReq?.(
      `${BILL_FETCH_API}/${
        localStorage.getItem('id') || cookies?.userId
      }/bill/fetch`,
      'POST',
      body,
      getRes
    );
  };

  return (
    <div className="mt-5">
      {apiData?.length > 0 ? (
        <>
          <h1 className="mb-4 text-xs font-semibold text-gray-c2">
            Your Recent Recharge
          </h1>

          <div className="flex flex-col gap-3">
            {apiData?.map((ele, i) => (
              <div
                onClick={() => {
                  const stringifyData = JSON.stringify(ele);
                  redirectionHandler(stringifyData, ele?.subType || '');
                }}
                className="flex items-center gap-3 rounded-lg border border-solid border-[#F0F0F0] p-3"
                key={i}
              >
                <div className="flex size-9 w-fit items-center justify-center">
                  <Image
                    src={`https://static.mobikwik.com/appdata/operator_icons/op${ele?.opId}.png`}
                    alt={'logo'}
                    className="rounded-full border border-[#F0F0F0] p-1"
                    unoptimized
                    width={34}
                    height={34}
                  />
                </div>
                <div className="flex w-full flex-col gap-0">
                  <p className="w-11/12 truncate text-sm font-medium text-black-c1">
                    {ele.opName}
                  </p>
                  <p className="text-xs font-normal text-black-c1 opacity-60">
                    {ele.number}
                  </p>
                  {ele.lastAmount && (
                    <div className="text-xxs font-medium text-black-c1 opacity-70">
                      <span>Last Recharge: </span>{' '}
                      {/* <span>₹{ele.lastAmount}</span> {' '} */}
                      <span>
                        {moment(ele?.lastModifiedDate).format('DD MMM YYYY')}
                      </span>
                    </div>
                  )}
                </div>
                {/* <button
                  className='rounded-[6px] bg-blue-900 p-[6px] text-xxs font-medium text-white-0'
                  onClick={() =>c}
                >
                  Pay Now
                </button> */}
              </div>
            ))}
          </div>
        </>
      ) : null}
      {noDataFound && (
        <div className="absolute left-0 top-0 z-50 h-screen w-full bg-black-10 bg-opacity-50">
          <div className="fixed bottom-0 left-0 w-full">
            <BottomSheet heading="" hideCloseButton={true}>
              <div className="flex flex-col items-center justify-center gap-1 p-4 pt-0 text-center text-black-10">
                <Image src={NoBillSvg} alt="NoBillSvg" className="mb-3" />
                <h3 className="text-base font-medium">
                  You`ve no outstanding{' '}
                  {capitalize(formatHeading(router?.query?.subType))} bill
                </h3>
                <p className="text-xs font-normal">
                  Currently, there are no outstanding{' '}
                  {capitalize(formatHeading(router?.query?.subType))} bills. New
                  bills will be displayed when available.
                </p>
                <button
                  className="mt-4 w-full rounded  bg-blue-900 p-3 text-base font-medium text-white-0"
                  onClick={() => setNoDataFound(false)}
                >
                  Pay other bills
                </button>
              </div>
            </BottomSheet>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingBills;
