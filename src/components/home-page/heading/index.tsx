import React from 'react';

type HeadingProps = {
  title: string;
  subTitle: string;
  children: React.ReactNode;
};
const Heading: React.FC<HeadingProps> = ({ title, subTitle, children }) => {
  return (
    <div className="flex flex-col gap-3 py-8">
      <h1 className="text-xl font-medium text-black-c3">{title}</h1>
      <p className="text-base font-normal text-gray-c9">{subTitle}</p>
      {children}
    </div>
  );
};

export default Heading;
