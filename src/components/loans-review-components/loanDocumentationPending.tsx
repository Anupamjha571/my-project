import Image from 'next/image';
import Link from 'next/link';
import router from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';

import Button from '@/components/Button';
import { useStepper } from '@/hooks/useStepper';
import useWindowDimensions from '@/hooks/useWindowDimensions';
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
  const { isDesktopView } = useWindowDimensions();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [currentStep, setCurrentStep] = useState(0);

  const step = useStepper(data);

  useEffect(() => {
    setCurrentStep(step);
  }, [step]);

  const onContinue = (ctaType: string, profileId: string) => {
    setCookie('profileId', profileId, { path: '/' });
    router.push('/on-boarding');
  };

  return (
    <div className="bg-gray-c2 p-4">
      <div className="hidden sm:block">
        <div className="flex w-full gap-4 overflow-auto sm:flex-col">
          {data?.map((ele, i: number) => (
            <div
              className="flex min-h-20 !min-w-[333px] items-center justify-between gap-3 rounded-xl border bg-white-0 px-4 py-3"
              key={i}
            >
              <div className="flex size-[34px] shrink-0">
                <Image
                  src={ele?.stateLogo}
                  alt="logo"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </div>

              <div className="text-left">
                <h3 className="text-xs font-semibold text-[#1F3262]">
                  {ele?.title}
                </h3>
                <p className="!m-0 text-xs text-gray-500">{ele?.subtitle}</p>
              </div>
              <div>
                <Button
                  btnName="Continue"
                  btnType="primary"
                  onClick={() => onContinue(ele?.cta, ele?.id)}
                  loader={false}
                  className="rounded-md !py-2 text-xxs"
                  borderColor="border-[#244CA1]"
                  disabled={ele?.cta?.disable}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="block sm:hidden">
        <div className="flex w-full gap-4 overflow-auto">
          <div className="flex min-h-20 items-center justify-between gap-3 rounded-xl border bg-white-0 px-4 py-3">
            <div className="flex size-[34px] shrink-0">
              <Image
                src={data?.[currentStep - 1]?.stateLogo}
                alt="logo"
                width={34}
                height={34}
                className="object-contain"
              />
            </div>

            <div className="text-left">
              <h3 className="text-xs font-semibold text-[#1F3262]">
                {data?.[currentStep - 1]?.title}
              </h3>
              <p className="!m-0 text-xs text-gray-500">
                {data?.[currentStep - 1]?.subtitle}
              </p>
            </div>
            <div>
              <Link
                href={'/on-boarding'}
                className={`rounded-md bg-blue-100 !p-2 text-xxs text-white-0 ${
                  data?.[currentStep - 1]?.cta?.disable &&
                  '!cursor-not-allowed !bg-[#DDD] !text-[#606060]'
                }`}
                onClick={() =>
                  setCookie('profileId', data?.[currentStep - 1]?.id)
                }
              >
                Continue
              </Link>
            </div>
          </div>
        </div>
      </div>

      {!isDesktopView && totalSteps > 1 && (
        <div className="mt-2 flex items-center justify-center gap-2">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className={`size-2 rounded-full ${
                index === currentStep - 1 ? 'bg-blue-500' : 'bg-gray-200'
              }`}
              onClick={() => setCurrentStep(index + 1)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LoanDocumentationPending;
