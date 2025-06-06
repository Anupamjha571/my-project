import React from 'react';

import DynamicLayout from './layout';
import Loader from './loader';

const DynamicHomePage = ({
  pageData,
  className,
  isLoading,
}: {
  pageData: any;
  className?: string;
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return (
      <div className="flex h-full flex-col gap-6 bg-white-300 p-4">
        <Loader />
      </div>
    );
  }
  return (
    <div className={`flex flex-col gap-2 bg-[#F4F6F9] ${className || ''}`}>
      <DynamicLayout layoutData={pageData?.payload?.rs || []} />
    </div>
  );
};

export default DynamicHomePage;
