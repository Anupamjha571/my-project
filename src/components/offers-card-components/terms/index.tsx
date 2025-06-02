import type { FC } from 'react';
import React, { useState } from 'react';

interface TermsNConditionProps {
  data: string | undefined | null;
}

const TermsNCondition: FC<TermsNConditionProps> = ({
  data,
}: TermsNConditionProps) => {
  const [viewTerms, setViewTerms] = useState(false);
  return (
    <>
      <h1
        className='my-3 text-xxs font-medium text-blue-900'
        onClick={() => setViewTerms(!viewTerms)}
      >
        Terms and Condition applied*
      </h1>
      {viewTerms && (
        <ul className='bg-white-0 p-3 flex flex-col gap-3 rounded-lg'>
          {data?.points?.map((ele: string, i: number) => (
            <li
              className='text-xxs font-normal  items-center text-black-10 flex gap-2'
              key={i}
            >
              <div className='h-1 w-1 bg-black-10 rounded-full' />
              <header className='w-full'>{ele}</header>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default TermsNCondition;
