import React from 'react';
import BannerSkeleton from './banner';
import DefaultCard from './defaultCard';

const Loader = () => {
  return (
    <>
      <BannerSkeleton />
      <DefaultCard />
      <DefaultCard />
      <DefaultCard />
      <DefaultCard />
    </>
  );
};

export default Loader;
