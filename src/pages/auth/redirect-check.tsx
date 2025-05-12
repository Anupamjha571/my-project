import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

import Loader from '@/components/loader';
import { GET_PROFILE_BY_PRODUCT } from '@/utils/APIConstant';
import { parseCookies } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

interface RedirectCheckProps {
  route?: string;
}

const RedirectCheck: React.FC<RedirectCheckProps> = (props) => {
  const router = useRouter();

  useEffect(() => {
    if (props?.route) {
      router.replace(`/${props?.route}`);
    }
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

  const token = cookies?.token;
  console.log(cookies?.token, { cookies });

  if (context.query?.accountId && context.query?.productType) {
    const { accountId, productType } = context.query;
    console.log({ accountId });

    try {
      const url = attachParams(GET_PROFILE_BY_PRODUCT, {
        accountId,
        productType,
      });

      const getProfileRes = await fetch(url.href, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
      });

      const getProfileData = await getProfileRes.json();

      let route;

      if (getProfileData?.payload?.length > 1) {
        route = `/loans-review/${context.query?.productType}`;
      } else if (
        getProfileData?.payload?.length === 1 &&
        getProfileData?.payload?.[0]?.active
      ) {
        return {
          redirect: {
            destination: `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?userId=${accountId}&token=${token}&route=loans&version=v2`,
            permanent: false,
          },
        };
      } else if (
        getProfileData?.payload?.length === 1 &&
        !getProfileData?.payload?.[0]?.active
      ) {
        route = `/on-boarding`;
      }

      return {
        props: {
          route: route || '/',
        },
      };
    } catch (error) {
      console.error('Error in fetching get profiles data:', error);
      return {
        props: {
          route: '/',
        },
      };
    }
  }

  return {
    redirect: {
      destination: '/login',
      permanent: false,
    },
  };
}
