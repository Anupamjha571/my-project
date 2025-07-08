import Image from 'next/image';
import React from 'react';

import { ProvidedBy } from '@/utils/constants';

const CreditScoreFooter = () => {
  return (
    <div className="mb-10 flex items-center justify-center">
      <div className="justify-start text-xxs font-medium tracking-tight text-black-10 opacity-60">
        {ProvidedBy}
      </div>
      <Image width={48} height={16} src="/crif-logo.svg" alt="icon" />
    </div>
  );
};

export default CreditScoreFooter;
