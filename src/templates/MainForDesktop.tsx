import React from 'react';

import Header from '@/components/headerForDesktop';
import OnBoardingCard from '@/components/on-boarding-card';
import { GstDetailsScreenText } from '@/utils/constants';
import type { WithChildren } from '@/utils/interfaceConstants';

const MainForDesktop: React.FC<WithChildren> = ({ children }) => (
  <div className="hidden sm:block">
    <div className="flex h-screen flex-col bg-gray-c2">
      <Header />
      <OnBoardingCard
        heading={GstDetailsScreenText.headerText}
        subHeading={GstDetailsScreenText.subTitle}
      >
        {children}
      </OnBoardingCard>
    </div>
  </div>
);

export default MainForDesktop;
