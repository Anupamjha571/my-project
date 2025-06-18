import React from 'react';

import { TitleCaseCapitalize } from '@/utils/helper';

type HeadingProps = {
  title: string;
  subTitle: string;
  children: React.ReactNode;
  className?: string;
};
const Heading: React.FC<HeadingProps> = ({
  title,
  subTitle,
  children,
  className,
}) => {
  return (
    <div className={`flex flex-col gap-3 py-6 ${className}`}>
      <div className="mb-4 flex items-center gap-20">
        <div className="">
          <h1 className="text-xl font-semibold text-blue-c7">
            {title ? TitleCaseCapitalize(title) : ''}
          </h1>
          {/* <p className="mt-3 text-base font-normal text-gray-c9">{subTitle}</p> */}
        </div>
        <div className="grow border-t border-solid border-blue-c14" />
      </div>
      {children}
    </div>
  );
};

export default Heading;
