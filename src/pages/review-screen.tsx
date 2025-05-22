import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import CongratsUser from '@/components/congratsUser';
import { CookieNames } from '@/utils/constants';

const ReviewScreen = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const handleClick = async () => {
    // if (cookies?.version === 'v1')
    await router.push({
      pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
      query: {
        token: cookies?.token,
        userId: cookies?.userId,
        version: cookies?.version,
        route: '/',
        refreshToken: cookies?.refreshToken || '',
      },
    });
    // else router.push('/');
  };

  return <CongratsUser handleClick={handleClick} />;
};

export default ReviewScreen;
