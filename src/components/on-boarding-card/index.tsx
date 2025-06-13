import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import GstSvg from '@/public/gst.svg';
import LeftSvg from '@/public/left-arrow.svg';
import SecureSvg from '@/public/secure.svg';
import { CookieNames, SeecureText } from '@/utils/constants';
import type { OnBoardingCardProps } from '@/utils/interfaceConstants';

const OnBoardingCard: React.FC<OnBoardingCardProps> = ({
  heading,
  subHeading,
  children,
  logo,
}) => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const onBackHandeler = async () => {
    if (typeof cookies?.prevPgId === 'undefined') return;
    router.replace({
      pathname: `/on-boarding`,
      query: { pageId: cookies?.prevPgId },
    });
  };

  return (
    <div className="relative m-auto min-w-half">
      <div className="max-h-[85vh] min-h-[40vh] overflow-y-auto rounded-t-lg bg-white-0 p-8 pb-[50px]">
        <button
          className={`flex gap-2 text-xs font-normal ${
            typeof cookies?.prevPgId === 'undefined' ? 'opacity-35' : ''
          }`}
          onClick={onBackHandeler}
        >
          <Image src={LeftSvg} alt="LeftSvg" /> <span>Go Back</span>
        </button>
        <div className="mt-10 flex justify-between gap-24">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-medium text-black-1000">{heading}</h1>
            <h4 className="text-sm font-normal text-black-c1">{subHeading}</h4>
          </div>
          <Image
            src={logo || GstSvg}
            alt="GstSvg"
            className="size-24"
            width={100}
            height={100}
          />
        </div>
        {children}
      </div>
      <div className={`absolute inset-x-0 bottom-0 z-10 rounded-b-lg`}>
        <label
          className="flex items-center justify-center gap-2 bg-blue-c3 py-4 text-xs font-normal"
          style={{ backgroundColor: '#F0F7FF' }}
        >
          <Image src={SecureSvg} alt="SecureSvg" />
          {SeecureText}
        </label>
      </div>
    </div>
  );
};

export default OnBoardingCard;
