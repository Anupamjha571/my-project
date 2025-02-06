import React from 'react';

import Header from '@/components/headerForDesktop';
import OnBoardingCard from '@/components/on-boarding-card';

const Home = () => {
  return (
    <div className="flex h-screen flex-col bg-gray-c2">
      <Header />
      <OnBoardingCard />
    </div>
  );
};

export default Home;
