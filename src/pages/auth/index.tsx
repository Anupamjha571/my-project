import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import { CookieNames } from '@/utils/constants';

interface AuthProps {
  token: string;
  userid: string;
  productType: string;
  accountId: string;
  route: string;
  source: string;
}

const Auth: React.FC<AuthProps> = (props) => {
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const router = useRouter();

  useEffect(() => {
    CookieNames.forEach((cookie) => {
      removeCookie(cookie, { path: '/' });
    });

    setCookie('version', 'v2');

    if (props?.token) setCookie('token', props.token, { path: '/' });
    if (props?.userid) setCookie('userId', props.userid, { path: '/' });
    if (props?.source) setCookie('source', props?.source, { path: '/' });

    if (props?.userid && props?.token) {
      // Redirect after cookies are set
      router.replace({ pathname: '/on-boarding', query: { pageId: '' } });
    }

    if (props?.productType && props?.accountId && props?.route) {
      setCookie('productType', props.productType, { path: '/' });
      setCookie('userId', props.accountId, { path: '/' });

      router.replace(`/${props?.route}`);
    }
  }, [props]);

  return (
    <div className="flex h-screen items-center justify-center ">
      <Loader />
    </div>
  );
};

export default Auth;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  if (context.query?.token && context.query?.userId) {
    const { token, userId } = context.query;
    return {
      props: {
        token,
        userid: userId,
      },
    };
  }

  if (
    context.query?.token &&
    context.query?.accountId &&
    context.query?.productType
  ) {
    const { token, accountId, productType } = context.query;
    return {
      props: {
        token,
        productType,
        accountId,
        route: `auth/redirect-check?accountId=${accountId}&productType=${productType}`,
        source: context.query?.source || '',
      },
    };
  }

  if (context.query?.programId) {
    return {
      redirect: {
        destination: `/login?programId=${context.query?.programId || ''}`,
        permanent: false,
      },
    };
  }

  return {
    redirect: {
      destination: '/login',
      permanent: false,
    },
  };
}
