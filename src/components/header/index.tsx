import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

import BackIcon from '@/public/BackIcon.svg';
import HeadphoneIcon from '@/public/HeadphoneIcon.svg';

const Header = (props) => {
  const router = useRouter();
  return (
    <div className="sticky inset-x-0 top-0 z-50 flex items-center justify-between bg-white-0 px-4 py-3 shadow-sm">
      <Image
        src={BackIcon}
        alt="BackIcon"
        className={`cursor-pointer ${
          typeof props?.cookies?.prevPgId === 'undefined' ? 'opacity-35' : ''
        } ${props?.className}`}
        onClick={() => (props?.onBack ? props?.onBack() : router.back())}
      />
      <header className="text-center text-sm font-medium text-black-1000">
        {props.headerText}
      </header>
      <Image src={HeadphoneIcon} alt="ShadowSvg" className="cursor-pointer" />
    </div>
  );
};

export default Header;
