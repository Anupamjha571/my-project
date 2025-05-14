import Image from 'next/image';
import router from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import { CookieNames } from '@/utils/constants';

interface LoanDocumentationPendingProps {
  onContinue?: () => void;
  totalSteps?: number;
  data: any;
}

const LoanDocumentationPending: React.FC<LoanDocumentationPendingProps> = ({
  totalSteps = 0,
  data,
}) => {
  const [cookies, setCookie] = useCookies(CookieNames);

  const [currentStep, setCurrentStep] = useState(1);
  const [isIncreasing, setIsIncreasing] = useState(true);
  const onContinue = (ctaType: string, profileId: string) => {
    setCookie('profileId', profileId, { path: '/' });
    router.push('/on-boarding');
  };
  useEffect(() => {
    if (totalSteps > 1) {
      const interval = setInterval(() => {
        setCurrentStep((prevStep) => {
          if (isIncreasing) {
            if (prevStep < data?.length) {
              return prevStep + 1;
            }
            setIsIncreasing(false);
            return prevStep - 1;
          }
          if (prevStep > 1) {
            return prevStep - 1;
          }
          setIsIncreasing(true);
          return prevStep + 1;
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isIncreasing, data?.length]);
  return (
    <div className="bg-gray-c2 p-4">
      <div className="flex items-center gap-3 rounded-xl border bg-white-0 px-4 py-3">
        <Image
          src={data?.[currentStep - 1]?.logo}
          alt="Pending"
          width={34}
          height={34}
        />

        <div className="text-left">
          <h3 className="text-sm font-semibold text-[#1F3262]">
            {data?.[currentStep - 1]?.title}
          </h3>
          <p className="text-xs text-gray-500">
            {data?.[currentStep - 1]?.subtitle}
          </p>
        </div>
        <div>
          <Button
            btnName="Continue"
            btnType="primary"
            onClick={() =>
              onContinue(
                data?.[currentStep - 1].cta,
                data?.[currentStep - 1].id
              )
            }
            loader={false}
            className="rounded-md !py-2 text-xxs"
            borderColor="border-[#244CA1]"
          />
        </div>
      </div>
      {totalSteps > 1 && (
        <div className="mb-5 mt-2 flex items-center justify-center gap-2">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className={`size-2 rounded-full ${
                index === currentStep - 1 ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LoanDocumentationPending;
