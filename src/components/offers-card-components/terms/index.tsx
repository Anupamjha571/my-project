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
        className="my-3 text-xs font-bold text-blue-900"
        onClick={() => setViewTerms(!viewTerms)}
      >
        Terms and Condition applied*
      </h1>
      {viewTerms && (
        <ul className="pb-24">
          {data?.points?.map((ele: string, i: number) => (
            <li className="my-3 text-xs font-normal text-gray-0" key={i}>
              {ele}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default TermsNCondition;
