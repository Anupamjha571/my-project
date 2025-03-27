import { useRouter } from 'next/router';
import React from 'react';

import CongratsUser from '@/components/congratsUser';
import useWindowDimesions from '@/hooks/useWindowDimensions';

const ReviewScreen = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimesions();

  const handleClick = async () => {
    await router.push('/');
  };

  return (
    <>
      {isDesktopView ? (
        <CongratsUser handleClick={handleClick} />
      ) : (
        <>
          <CongratsUser handleClick={handleClick} />
        </>
      )}
    </>
  );
};

export default ReviewScreen;
