import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';

import CongratsUser from '@/components/congratsUser';
import useWindowDimensions from '@/hooks/useWindowDimensions';
import { CookieNames } from '@/utils/constants';
import { callFlutterHandlers } from '@/utils/helper';

const ReviewScreen = () => {
  const router = useRouter();
  const [cookies] = useCookies(CookieNames);
  const { isDesktopView } = useWindowDimensions();

  const handleClick = async () => {
    if (window.flutter_inappwebview) {
      callFlutterHandlers({
        proceedToDashboard: true,
      });
    }
    // if (cookies?.version === 'v1')
    await router.push({
      pathname: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth`,
      query: {
        token: cookies?.token,
        userId: cookies?.profileId || cookies?.userId,
        version: 'v2',
        route: isDesktopView ? '/' : '/loans',
        refreshToken: cookies?.refreshToken || '',
      },
    });
    // else
    await router.push('/');
  };

  return <CongratsUser handleClick={handleClick} />;
};

export default ReviewScreen;
