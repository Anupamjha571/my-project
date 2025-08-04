'use client';

import Image from 'next/image';
import type { Dispatch, SetStateAction } from 'react';
import React, { useEffect, useState } from 'react';

import AssuredIcon from '@/public/assuredIcon.svg';

interface SplashScreenProps {
  isVisible: boolean;
  setIsVisible: Dispatch<SetStateAction<boolean>>;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  isVisible,
  setIsVisible,
}) => {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
      setTimeout(() => setIsVisible(false), 2000); // Auto-hide after 3s
    } else {
      setTimeout(() => setShouldRender(false), 500);
    }
  }, [isVisible, setIsVisible]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white-0 text-black-10 transition-all duration-500 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
      }`}
    >
      <Image
        src={AssuredIcon}
        alt='Splash Image'
        className='size-40 object-cover'
      />
      <button
        onClick={() => setIsVisible(false)}
        className='mt-10 rounded-lg bg-orange-500 px-6 py-2 text-white-0'
      >
        PAYMENT SUCCESSFUL
      </button>
    </div>
  );
};

export default SplashScreen;
