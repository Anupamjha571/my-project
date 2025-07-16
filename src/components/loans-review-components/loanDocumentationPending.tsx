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
  activeProfiles?: any[];
}

const LoanDocumentationPending: React.FC<LoanDocumentationPendingProps> = ({
  totalSteps = 0,
  data,
  activeProfiles = [],
}) => {
  const { isDesktopView } = useWindowDimensions();
  const [cookies, setCookie] = useCookies(CookieNames);
  const [currentStep, setCurrentStep] = useState(0);
  const step = useStepper(data);

  useEffect(() => {
    setCurrentStep(step);
  }, [step]);

  const handleContinue = (profileId: string) => {
    setCookie('profileId', profileId, { path: '/' });
    router.push('/on-boarding');
  };

  const renderCard = (ele: any, isMobile?: boolean) => (
    <div
      className={`flex min-h-20 ${
        !isMobile && '!min-w-[333px]'
      } items-center justify-between gap-3 rounded-xl border bg-white-0 px-4 py-3`}
      key={ele?.id}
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
        <h3 className="text-xs font-semibold text-[#1F3262]">{ele?.title}</h3>
        <p className="!m-0 text-xs text-gray-500">{ele?.subtitle}</p>
      </div>

      <div>
        {isMobile ? (
          <Link
            href="/on-boarding"
            className={`rounded-md bg-blue-100 !p-2 text-xxs text-white-0 ${
              ele?.cta?.disable &&
              '!cursor-not-allowed !bg-[#DDD] !text-[#606060]'
            }`}
            onClick={() => setCookie('profileId', ele?.id)}
          >
            Continue
          </Link>
        ) : (
          <Button
            btnName="Continue"
            btnType="primary"
            onClick={() => handleContinue(ele?.id)}
            loader={false}
            className="rounded-md !py-2 text-xxs"
            borderColor="border-[#244CA1]"
            disabled={ele?.cta?.disable}
          />
        )}
      </div>
    </div>
  );

  const hasProfiles = Boolean(activeProfiles?.length);

  return (
    <div className="bg-gray-c2 p-4">
      {hasProfiles ? (
        <>
          {/* Desktop View */}
          {isDesktopView ? (
            <div className="hidden sm:block">
              <div className="flex w-full gap-4 overflow-auto sm:flex-col">
                {data?.map((ele: any) => renderCard(ele))}
              </div>
            </div>
          ) : (
            // Mobile View with Stepper
            <div className="block sm:hidden">
              <div className="flex w-full gap-4 overflow-auto">
                {renderCard(data?.[currentStep - 1], true)}
              </div>
              {totalSteps > 1 && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  {Array.from({ length: totalSteps }).map((_, index) => (
                    <div
                      key={index}
                      className={`size-2 rounded-full ${
                        index === currentStep - 1
                          ? 'bg-blue-500'
                          : 'bg-gray-200'
                      }`}
                      onClick={() => setCurrentStep(index + 1)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        // Fallback when no activeProfiles but still data is available
        <div className="flex w-full flex-col gap-4 overflow-auto">
          {data?.map((ele: any) => renderCard(ele))}
        </div>
      )}
    </div>
  );
};

export default LoanDocumentationPending;
