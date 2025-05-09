import React from 'react';

import ProgressBar from '@/components/progress-bar';

const OverAllLimit = () => {
  return (
    <div className="flex flex-col gap-4 px-4 py-5">
      <div className="flex justify-between">
        <p className="text-xs font-normal opacity-60">Overall approved limit</p>
        <p className="text-sm font-medium">₹1,00,000</p>
      </div>
      <div className="flex justify-between text-black-1000">
        <p className="text-xs font-normal opacity-60">Overall limit left</p>
        <p className="text-sm font-medium">₹1,00,000</p>
      </div>

      <ProgressBar bgColor={'#477DFF'} progress={50} />
    </div>
  );
};

export default OverAllLimit;
