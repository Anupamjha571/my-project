import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import { CookieNames } from '@/utils/constants';

interface AuthProps {
  token: string;
  userid: string;
}

const Auth: React.FC<AuthProps> = (props) => {
  const [cookies, setCookie, removeCookie] = useCookies(CookieNames);
  const router = useRouter();

  useEffect(() => {
    removeCookie('userId', { path: '/' });
    removeCookie('token', { path: '/' });

    if (props?.userid && props?.token) {
      setCookie('userId', props.userid, { path: '/' });
      setCookie('token', props.token, { path: '/' });
      setCookie('version', 'v2');

      // Redirect after cookies are set
      router.replace({ pathname: '/on-boarding', query: { pageId: '' } });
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
    context.query?.productId &&
    context.query?.lenderId &&
    context.query?.anchorId
  ) {
    return {
      redirect: {
        destination: `/login?lenderId=${
          context.query?.productId || ''
        }&lenderId=${context.query?.lenderId || ''}&anchorId=${
          context.query?.anchorId || ''
        }`,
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
