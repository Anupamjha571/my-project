import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

import SearchInput from '@/components/searchInput';
import { details } from '@/context/DetailsContext';

const CreateNewElectricityBill = ({ searchHandle, heading, data }) => {
  const router = useRouter();
  const { setData } = details();
  // console.log('data', data);

  return (
    <div className='flex flex-col max-h-full'>
      <h1 className='mb-4 text-sm font-semibold text-black-c1'>
        Select {heading} Operator
      </h1>
      <div className='mt-6 mb-4'>
        <SearchInput
          placeholder={'Search by name.'}
          handleOnChange={searchHandle}
        />
      </div>
      {/* <h1 className="mb-4 text-sm font-semibold text-black-c1">Rajasthan</h1> */}

      <div className='flex flex-col gap-4 max-h-full overflow-auto'>
        {data?.payload?.map((ele, i) => (
          <div key={i}>
            <div
              className='flex items-center gap-4'
              onClick={() => {
                if (ele?.category === 'FEE_PAYMENT') {
                  const { fields, ...restData } = ele;
                  setData(restData);
                  router.push(`/fee-payment`);
                } else {
                  router.push(
                    `/details-to-fetch-bills?id=${ele?.id}&subType=${router?.query?.subType}`
                  );
                }
              }}
            >
              <div className='w-[34px] rounded-[50px] border border-solid border-[#DDD]'>
                <Image
                  src={`https://static.mobikwik.com/appdata/operator_icons/op${ele?.opId}.png`}
                  alt='Logo'
                  width={34}
                  height={34}
                  className='h-full w-full object-cover p-1'
                  unoptimized
                />
              </div>
              <p className='text-xs font-normal text-black-c1'>{ele?.name}</p>
            </div>
            <div className='my-4 h-[1px] bg-[#EDEDED]'></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateNewElectricityBill;
