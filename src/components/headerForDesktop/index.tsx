import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

import KredmintLogo from '@/public/kredmint-logo.svg';
import ProfileLogo from '@/public/profile.svg';

import NeedHelp from '../need-help';
import Stepper from '../stepper';

const Header = () => {
  const router = useRouter();
  return (
    <div className="bg-white-0 px-7 py-3 xl:px-11">
      <div className="flex justify-between">
        <Image
          src={KredmintLogo}
          alt="KredmintLogo"
          className="cursor-pointer"
          onClick={() => router.push('/')}
        />
        <div className="flex items-center gap-3">
          <NeedHelp />
          <div className="flex size-10 items-center justify-center rounded-[50px] bg-gray-c4">
            <Image src={ProfileLogo} alt="ProfileLogo" />
          </div>
        </div>
      </div>
      <Stepper />
    </div>
  );
};

export default Header;
