import { useRouter } from 'next/router';
import React, { useMemo } from 'react';

import CongratsUser from '@/components/congratsUser';
import useWindowDimesions from '@/hooks/useWindowDimensions';
import MainForDesktop from '@/templates/MainForDesktop';

const ReviewScreen = () => {
  const router = useRouter();
  const { isDesktopView } = useWindowDimesions();

  const headings = useMemo(
    () => ({
      headerText: 'Congratulations, User!',
      subTitle: 'Your documents have been successfully submitted.',
    }),
    []
  );

  const handleClick = async () => {
    await router.push('/');
  };

  return (
    <>
      {isDesktopView ? (
        <MainForDesktop title={headings} loader={false}>
          <CongratsUser handleClick={handleClick} />
        </MainForDesktop>
      ) : (
        <>
          <CongratsUser handleClick={handleClick} />
        </>
      )}
    </>
  );
};

export default ReviewScreen;
