import React from 'react';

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
    <div className={`flex flex-col gap-3 py-8 ${className}`}>
      <div className="flex items-center gap-4">
        <div className="grow">
          <h1 className="text-xl font-medium text-black-c3">{title}</h1>
          <p className="mt-3 text-base font-normal text-gray-c9">{subTitle}</p>
        </div>

        <div className="h-[2px] w-3/4 rounded-xl border border-solid bg-gray-c8" />
      </div>
      {children}
    </div>
  );
};

export default Heading;
