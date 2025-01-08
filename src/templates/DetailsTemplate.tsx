import router from 'next/router';
import type { ReactNode } from 'react';
import React from 'react';

interface DetailsTemplateProps {
  heading: string;
  children: ReactNode;
  className?: string;
}

const DetailsTemplate = ({
  heading,
  children,
  className,
}: DetailsTemplateProps) => {
  return (
    <div className={`px-4 pt-5 ${className}`}>
      <div className="mb-5 flex items-start gap-5">
        <div className="w-6">
          <img
            onClick={() => router.back()}
            className="cursor-pointer"
            src="/arrowLeft.svg"
            alt="go back"
          />
        </div>
        <h3 className="text-base font-semibold">{heading}</h3>
      </div>
      {children}
    </div>
  );
};

export default DetailsTemplate;
