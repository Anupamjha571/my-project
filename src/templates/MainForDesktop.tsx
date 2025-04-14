import React from 'react';

import Header from '@/components/headerForDesktop';
import OnBoardingCard from '@/components/on-boarding-card';
import type { MainForDesktopProps } from '@/utils/interfaceConstants';

const MainForDesktop: React.FC<MainForDesktopProps> = ({
  children,
  title,
  loader,
}) => (
  <div
    className={`flex h-screen flex-col bg-gray-c2 ${
      loader ? 'opacity-45' : ''
    }`}
  >
    <Header />

    <OnBoardingCard
      heading={title?.headerText || ''}
      subHeading={title?.subTitle || ''}
      logo={title?.logo || ''}
    >
      {children}
    </OnBoardingCard>
  </div>
);

export default MainForDesktop;
