import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import { GET_PROFILE_BY_PRODUCT } from '@/utils/APIConstant';
import { CookieNames } from '@/utils/constants';
import { parseCookies } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

interface RedirectCheckProps {
  route?: string;
  source: string;
  profileId: string;
}

const RedirectCheck: React.FC<RedirectCheckProps> = (props) => {
  const router = useRouter();
  const [cookies, setCookie] = useCookies(CookieNames);

  useEffect(() => {
    if (props?.route) {
      router.replace(`/${props?.route}`);
    }
    if (props?.profileId)
      setCookie('profileId', props?.profileId, { path: '/' });
    if (props?.source) setCookie('source', props?.source, { path: '/' });
  }, [props]);
  return (
    <div className="flex h-screen items-center justify-center ">
      <Loader />
    </div>
  );
};

export default RedirectCheck;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const cookies = parseCookies(context.req);

  const fallBackRoute = context.query?.source === 'mobile_app' ? '/loans' : '/';

  const token = cookies?.token;

  const { accountId, productType } = context.query || {};

  // Redirect to login if required query params are missing
  if (!accountId || !productType) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  try {
    const url = attachParams(GET_PROFILE_BY_PRODUCT, {
      accId: accountId,
      productType,
    });

    const response = await fetch(url.href, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    const profiles = data?.payload || [];

    // Case 1: Multiple profiles – go to review
    if (profiles?.length > 1) {
      return {
        props: {
          route: `loans-review/${productType}`,
        },
      };
    }

    // Case 2: Not a single profile – redirect to product overview to create profile Id
    if (profiles?.length === 0) {
      return {
        props: {
          route: `product-details/${productType}`,
        },
      };
    }

    // Case 3: One active profile – redirect to single loan journey
    if (
      profiles?.length === 1 &&
      profiles[0]?.state?.toLowerCase() === 'active'
    ) {
      return {
        redirect: {
          destination: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${
            profiles[0]?.id
          }&token=${token}&route=loans&version=v2&refreshToken=${
            context.query?.refreshToken || ''
          }&source=${context.query?.source || ''}&mobile=${cookies?.mobile}`,
          permanent: false,
        },
      };
    }

    // Case 4: One inactive profile – go to onboarding
    if (
      profiles?.length === 1 &&
      profiles[0]?.state?.toLowerCase() !== 'active'
    ) {
      return {
        props: {
          profileId: profiles[0]?.id,
          route: 'on-boarding',
        },
      };
    }

    // Default fallback
    return {
      props: {
        route: fallBackRoute,
      },
    };
  } catch (error) {
    console.error('Error fetching profile data:', error);
    return {
      props: {
        route: fallBackRoute,
      },
    };
  }
}
