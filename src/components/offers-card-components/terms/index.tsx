import type { FC } from 'react';
import React from 'react';

interface TermsNConditionProps {
  data: string | undefined | null;
}

const TermsNCondition: FC<TermsNConditionProps> = ({
  data,
}: TermsNConditionProps) => (
  <>
    <h1 className="!my-3 text-xxs font-medium text-blue-900">
      Terms and Condition applied <sup>*</sup>
    </h1>
    <ul className="flex flex-col gap-3 rounded-lg bg-white-0 p-3 pb-24">
      {data?.points?.map((ele: string, i: number) => (
        <li
          className="flex items-center  gap-2 text-xxs font-normal text-black-10"
          key={i}
        >
          <div className="size-1 rounded-full bg-black-10" />
          <header className="w-full">{ele}</header>
        </li>
      ))}
    </ul>
  </>
);

export default TermsNCondition;
