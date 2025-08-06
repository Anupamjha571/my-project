import type { GetServerSidePropsContext } from 'next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useCookies } from 'react-cookie';

import Loader from '@/components/loader';
import { CookieNames, META_TITLE } from '@/utils/constants';
import { Head } from 'next/document';

interface AuthProps {
  token: string;
  userid: string;
  productType: string;
  accountId: string;
  route: string;
  source: string;
  profileId: string;
  mobile: string;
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
    if (props?.userid) setCookie('profileId', props.userid, { path: '/' });
    if (props?.source) setCookie('source', props?.source, { path: '/' });
    if (props?.profileId)
      setCookie('profileId', props?.profileId, { path: '/' });
    if (props?.mobile) setCookie('mobile', props?.mobile, { path: '/' });
    if (props?.userid && props?.token) {
      // Redirect after cookies are set
      router.replace({ pathname: '/on-boarding', query: { pageId: '' } });
    }
    if (props?.accountId) setCookie('userId', props.accountId, { path: '/' });
    if (props?.productType && props?.accountId && props?.route) {
      setCookie('productType', props.productType, { path: '/' });
      setCookie('userId', props.accountId, { path: '/' });

      router.replace(`/${props?.route}`);
    }
    if (props?.route) router.replace(`/${props?.route}`);
  }, [props]);

  return (
    <div>
      <Head>
        <title>{META_TITLE.AUTH}</title>
      </Head>
      <div className="flex h-screen items-center justify-center ">
        <Loader />
      </div>
    </div>
  );
};

export default Auth;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  if (
    context.query?.token &&
    context.query?.accountId &&
    context.query?.productType &&
    context.query?.subProductType
  ) {
    const { token, accountId, productType, subProductType } = context.query;

    if (!subProductType) {
      // return {
      //   props: {
      //     token,
      //     productType,
      //     accountId,
      //     route: `auth/redirect-check?accountId=${accountId}&productType=${subProductType}&refreshToken=${
      //       context.query?.refreshToken || ''
      //     }&source=${context.query?.source || ''}`,
      //     source: context.query?.source || '',
      //   },
      // };
      return {
        props: {
          token,
          productType,
          accountId,
          route: `loans`,
          source: context.query?.source || '',
          profileId: accountId || '',
          mobile: context.query?.mobile || '',
        },
      };
    }

    return {
      props: {
        token,
        productType,
        accountId,
        route: `auth/redirect-check?accountId=${accountId}&productType=${subProductType}&refreshToken=${
          context.query?.refreshToken || ''
        }&source=${context.query?.source || ''}`,
        source: context.query?.source || '',
        profileId: accountId || '',
        mobile: context.query?.mobile || '',
      },
    };
  }

  if (
    context.query?.token &&
    context.query?.accountId &&
    context.query?.route
  ) {
    const { token, accountId, route } = context.query;

    return {
      props: {
        token,
        accountId,
        route,
        source: context.query?.source || '',
        mobile: context.query?.mobile || '',
      },
    };
  }

  if (context.query?.token && context.query?.profileId) {
    return {
      props: {
        token: context.query?.token,
        profileId: context.query?.profileId,
        route: 'on-boarding',
        refreshToken: context.query?.refreshToken || '',
        userid: context.query?.userId || '',
        accountId: context.query?.accountId || '',
        source: context.query?.source || '',
        mobile: context.query?.mobile || '',
      },
    };
  }

  if (context.query?.token && context.query?.userId) {
    const { token, userId } = context.query;
    return {
      props: {
        token,
        userid: userId,
        refreshToken: context.query?.refreshToken || '',
        source: context.query?.source || '',
        accountId: context.query?.accountId || '',
        mobile: context.query?.mobile || '',
      },
    };
  }

  if (context.query?.programId) {
    const loginPageUrl = `/login?programId=${
      context.query?.programId || ''
    }&sourceBy=${context.query?.sourceBy || ''}&sourceType=${
      context.query?.sourceType || ''
    }`;
    let destination;

    if (context.query?.mobile) {
      const body = {
        username: context.query?.mobile,
        medium: 'SMS',
        meta: {},
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH_V1}/auth/otp?mobile=${
          context.query.mobile || ''
        }&pcId=${context.query?.programId || ''}&medium=SMS&sourceType=${
          context.query?.sourceType || ''
        }`,
        {
          method: 'POST',
          body: JSON.stringify(body),
          headers: {
            Authorization: 'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=',
          },
        }
      );
      if (response?.ok)
        destination = `/otp?programId=${
          context.query?.programId || ''
        }&mobile=${context.query?.mobile || ''}`;
      else destination = loginPageUrl;
    } else {
      destination = loginPageUrl;
    }

    return {
      redirect: {
        destination: destination || loginPageUrl,
        permanent: false,
      },
    };
  }

  if (context.query?.token && context.query?.refreshToken) {
    return {
      props: {
        token: context.query?.token || '',
        refreshToken: context.query?.refreshToken || '',
        route: context.query?.route || '/',
        source: context.query?.source || '/',
        mobile: context.query?.mobile || '',
        accountId: context.query?.accountId || '',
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
