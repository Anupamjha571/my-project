import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

const PendingBills = ({
  apiData,
}: {
  apiData: {
    opId: string;
    opName: string;
    number: string | undefined;
    lastAmount: string | undefined;
    lastModifiedDate?: any;
    subType?: string;
  }[];
}) => {
  const router = useRouter();

  return (
    <div className='mt-5'>
      {apiData?.length > 0 ? (
        <>
          <h1 className='mb-4 text-xs font-semibold text-custom-b2'>
            Your Recent Recharge
          </h1>

          <div className='flex flex-col gap-3'>
            {apiData?.map((ele, i) => (
              <div
                onClick={() => {
                  const stringifyData = JSON.stringify(ele);
                  if (ele?.subType === 'FAS_TAG') {
                    router.push(
                      `/bbps-payment/fast-tag?data=${stringifyData}&subTy=${
                        ele?.subType || ''
                      }`
                    );
                    return;
                  }
                  router.push(
                    `/bill-fetch?data=${stringifyData}&subType=${
                      ele?.subType || ''
                    }`
                  );
                }}
                className='flex items-center gap-3 rounded-lg border border-solid border-[#F0F0F0] p-3'
                key={i}
              >
                <div className='flex items-center justify-center h-9 w-9'>
                  <Image
                    src={`https://static.mobikwik.com/appdata/operator_icons/op${ele?.opId}.png`}
                    alt={'logo'}
                    className='border border-[#F0F0F0] p-1 rounded-full'
                    unoptimized
                    width={34}
                    height={34}
                  />
                </div>
                <div className='flex flex-col gap-0 w-full'>
                  <p className='text-sm font-medium text-black-c1 truncate w-11/12'>
                    {ele.opName}
                  </p>
                  <p className='text-xs font-normal text-black-c1 opacity-60'>
                    {ele.number}
                  </p>
                  {ele.lastAmount && (
                    <div className='text-xxs font-medium text-black-c1 opacity-70'>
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
    </div>
  );
};

export default PendingBills;
