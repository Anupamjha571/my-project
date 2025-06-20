import Image from 'next/image';
import router from 'next/router';
import type { ReactNode } from 'react';
import React from 'react';

interface DetailsTemplateProps {
  heading: string;
  children: ReactNode;
  className?: string;
  img?: any;
  childrenClass?: string;
  onClick?: any;
  headingClass?: string;
  notShowGlobalTemp?: boolean;
}

const DetailsTemplate = ({
  heading,
  children,
  className,
  img,
  childrenClass,
  onClick,
  headingClass,
  notShowGlobalTemp,
}: DetailsTemplateProps) => {
  if (!!notShowGlobalTemp) {
    return (
      <div className={`h-full px-4 py-3 ${childrenClass || ''}`}>
        {children}
      </div>
    );
  }
  return (
    <div className={` ${className || 'overflow-auto'} h-[100dvh]`}>
      <div
        className={`mb-5 flex items-start gap-5 px-4 py-3 shadow-md ${
          img ? 'justify-between' : null
        }`}
      >
        <div className='flex gap-3 items-center'>
          <div className='w-6'>
            <img
              onClick={() => (onClick ? onClick() : router.back())}
              className='cursor-pointer'
              src='/arrowLeft.svg'
              alt='go back'
            />
          </div>
          <h3 className={`text-base font-semibold ${headingClass || ''}`}>
            {heading}
          </h3>
        </div>
        {img ? (
          <Image src={img} alt='img' className='h-[25.8px] w-16 object-cover' />
        ) : null}
      </div>
      <div className={`h-full px-4 py-3 ${childrenClass || ''}`}>
        {children}
      </div>
    </div>
  );
};

export default DetailsTemplate;
