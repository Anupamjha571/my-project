import Image from 'next/image';
import React from 'react';

import Button from '@/components/Button';
import pendingIcon from '@/public/warning.svg';

interface LoanDocumentationPendingProps {
  onContinue?: () => void;
  currentStep?: number;
  totalSteps?: number;
}

const LoanDocumentationPending: React.FC<LoanDocumentationPendingProps> = ({
  onContinue = () => {},
  currentStep = 1,
  totalSteps = 3,
}) => {
  return (
    <div className="bg-gray-c2 p-4">
      <div className="flex items-center gap-3 rounded-xl border bg-white-0 px-4 py-3">
        {/* <div className="size-6 text-amber-400"></div> */}
        <Image src={pendingIcon} alt="Pending" />

        <div className="text-left">
          <h3 className="text-sm font-semibold text-[#1F3262]">
            Loan documentation pending
          </h3>
          <p className="text-xs text-gray-500">
            You're halfway there. Complete documentation to proceed.
          </p>
        </div>
        <div>
          <Button
            btnName="Continue"
            btnType="primary"
            onClick={onContinue}
            loader={false}
            className="rounded-md !py-2 text-xxs"
            borderColor="border-[#244CA1]"
          />
        </div>
      </div>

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
    </div>
  );
};

export default LoanDocumentationPending;
