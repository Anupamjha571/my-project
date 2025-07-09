/* eslint-disable no-nested-ternary */
import Image from 'next/image';
import React from 'react';

import Button from '@/components/Button';
import { ProvidedBy } from '@/utils/constants';
import { calculateWaitTime } from '@/utils/helper';

interface BannerProps {
  heading?: string;
  subHeading?: string;
  page?: string;
  tabs?: string[];
  button?: boolean;
  onBtnClick?: () => void;
  imgTopMargin?: string;
  cibilData?: any;
  cibilScore?: string | null;
}

const CreditScoreBanner: React.FC<BannerProps> = ({
  heading,
  subHeading,
  page,
  tabs,
  button,
  onBtnClick,
  imgTopMargin,
  cibilScore,
  cibilData,
}) => {
  return (
    <div
      className={`w-full bg-gradient-to-br from-indigo-50 via-green-50 ${
        page === 'home' ? 'p-0' : 'p-4'
      }`}
    >
      {heading && (
        <h1 className="mb-4 text-xxs font-medium tracking-widest text-blue-950">
          {heading}
        </h1>
      )}
      <div className="flex justify-between">
        <div>
          <div className="w-52   text-sm font-medium leading-tight text-blue-950">
            <h1 className={!cibilScore ? `mb-4` : 'mb-2'}>{subHeading}</h1>
            {cibilScore && (
              <>
                <div className="flex items-center gap-2 font-semibold">
                  <div>
                    <span
                      className={`${
                        Number(cibilScore) <= 549
                          ? 'text-red-700'
                          : Number(cibilScore) <= 749
                          ? 'text-yellow-700'
                          : 'text-green-700'
                      }`}
                    >
                      {cibilScore}
                    </span>
                    <span>/</span>
                    <span>900</span>
                  </div>
                  <div className="size-1 rounded-full bg-blue-950 opacity-60"></div>
                  <div
                    className={`${
                      Number(cibilScore) <= 549
                        ? 'text-red-700'
                        : Number(cibilScore) <= 749
                        ? 'text-yellow-700'
                        : 'text-green-700'
                    }`}
                  >
                    {Number(cibilScore) <= 549
                      ? 'Poor'
                      : Number(cibilScore) <= 749
                      ? 'Average'
                      : 'Excellent'}
                  </div>
                </div>
                {cibilData && cibilData?.waitTime && (
                  <div className="mt-4 w-fit rounded-xl bg-white-0 px-3 py-1 text-xxs font-medium text-blue-950 opacity-60">
                    New refresh available in{' '}
                    {calculateWaitTime(cibilData?.waitTime)}
                  </div>
                )}
              </>
            )}
            {button && (
              <Button
                btnName={`${cibilScore ? 'View' : 'Check now'}`}
                btnType="primary"
                onClick={onBtnClick}
                className={`${
                  cibilScore && 'mt-4'
                } !w-fit rounded-md px-2 py-1 !text-xs`}
              />
            )}
          </div>
          <div
            className={`mt-4 flex flex-wrap items-center justify-start gap-3`}
          >
            {tabs &&
              tabs?.map((tab, i) => (
                <div className="w-fit rounded-md bg-white-0 px-2 py-1" key={i}>
                  <div className="justify-start whitespace-nowrap  text-xs font-medium text-sky-600">
                    {tab}
                  </div>
                </div>
              ))}
          </div>
        </div>

        <Image
          className={imgTopMargin || 'mt-4'}
          width={112}
          height={96}
          src="/lense-meter.svg"
          alt="icon"
        />
      </div>
      <div
        className={`flex items-center ${
          page === 'home' ? 'justify-center' : 'mt-4 justify-start gap-2'
        } `}
      >
        <div className="text-xxs font-medium tracking-tight text-black-10 opacity-60">
          {ProvidedBy}
        </div>
        <Image width={48} height={16} src="/crif-logo.svg" alt="icon" />
      </div>
    </div>
  );
};

export default CreditScoreBanner;
