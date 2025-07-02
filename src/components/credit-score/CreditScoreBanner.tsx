import Image from 'next/image';
import React from 'react';

function CreditScoreBanner() {
  const tabsText = [
    'Detailed insights',
    '100% safe',
    'No impact on CIBIL',
    'Reliable',
  ];
  return (
    <div className="flex w-full flex-col gap-4 bg-gradient-to-br from-indigo-50 via-green-50 p-4">
      <div className="flex">
        <div>
          <div className="w-52 justify-center  text-sm font-medium leading-tight text-blue-950">
            Your credit score is just few steps away!
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-start gap-3">
            {tabsText?.map((tab, i) => (
              <div className="w-fit rounded-md bg-white-0 px-2 py-1" key={i}>
                <div className="justify-start whitespace-nowrap  text-xs font-medium text-sky-600">
                  {tab}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Image
          className="mt-4"
          width={112}
          height={96}
          src="/lense-meter.svg"
          alt="icon"
        />
      </div>
      <div className="flex items-center justify-start gap-2">
        <div className="justify-start text-xxs font-medium tracking-tight text-black-10 opacity-60">
          Provided by
        </div>
        <Image width={48} height={16} src="/crif-logo.svg" alt="icon" />
      </div>
    </div>
  );
}

export default CreditScoreBanner;
