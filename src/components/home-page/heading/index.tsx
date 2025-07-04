import React from 'react';

import Button from '@/components/Button';
import { TitleCaseCapitalize } from '@/utils/helper';

type HeadingProps = {
  title: string;
  subTitle: string;
  children: React.ReactNode;
  className?: string;
  showBtn?: boolean;
  onClick?: () => void;
};
const Heading: React.FC<HeadingProps> = ({
  title,
  subTitle,
  children,
  className,
  showBtn,
  onClick,
}) => {
  return (
    <div className={`flex flex-col gap-3 py-6 ${className}`}>
      <div
        className={`mb-4 flex items-center gap-20 ${
          showBtn ? 'justify-between' : ''
        }`}
      >
        <div className="">
          <h1 className="text-xl font-semibold text-blue-c7">
            {title ? TitleCaseCapitalize(title) : ''}
          </h1>
          {/* <p className="mt-3 text-base font-normal text-gray-c9">{subTitle}</p> */}
        </div>
        {!showBtn ? (
          <div className="grow border-t border-solid border-blue-c14" />
        ) : (
          <Button
            btnName="Click for more detailed view"
            btnType="primary"
            onClick={onClick}
            className="!w-48 !rounded-md !px-3 !py-2 !text-xs !font-medium"
          />
        )}
      </div>
      {children}
    </div>
  );
};

export default Heading;
