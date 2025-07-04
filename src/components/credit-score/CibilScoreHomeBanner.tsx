import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

import Button from '@/components/Button';

const CibilScoreHomeBanner = () => {
  const router = useRouter();
  return (
    <div className="bg-gradient-to-br from-indigo-50 via-green-50 to-white-0">
      <div className="p-4">
        <div className="justify-center  text-xxs font-medium tracking-widest text-blue-950">
          CREDIT SCORE
        </div>
        <div className="flex  items-center justify-between">
          <h1>Check your Credit Score on Kredmint - Fast & Simple! </h1>
          <Image
            className="mt-4"
            width={112}
            height={96}
            src="/lense-meter.svg"
            alt="icon"
          />
        </div>
        <Button
          btnType="Primary"
          btnName="Check now"
          onClick={() => router?.push('/cibil')}
        />
        <div className="flex items-center justify-center">
          <div className="justify-start text-xxs font-medium tracking-tight text-black-10 opacity-60">
            Provided by
          </div>
          <Image width={48} height={16} src="/crif-logo.svg" alt="icon" />
        </div>
      </div>
    </div>
  );
};

export default CibilScoreHomeBanner;
