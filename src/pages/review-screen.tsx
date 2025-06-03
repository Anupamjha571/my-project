import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import CongratsUser from '@/components/congratsUser';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';

const ReviewScreen = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);

  const handleClick = async () => {
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        proceedToDashboard: true,
      });
      window.location.href = `${
        process.env.NEXT_PUBLIC_MERCHANT_V1
      }/auth?token=${cookies?.token}&userId=${cookies?.userId}&refreshToken=${
        cookies?.refreshToken
      }&version=${cookies?.version}&route=/loans&source=${
        cookies?.source || ''
      }`;
      return;
    }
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
