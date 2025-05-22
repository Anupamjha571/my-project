import type { GetServerSidePropsContext } from 'next';
import React from 'react';

import { parseCookies } from '@/utils/helper';

const Home = () => {
  return <div></div>;
};

export default Home;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const cookies = parseCookies(context.req);

  const destination = cookies?.token
    ? `${process.env.NEXT_PUBLIC_MERCHANT_V1}/auth?token=${
        cookies?.token || ''
      }&userId=${cookies?.userId || ''}&version=${
        cookies?.version || ''
      }&refreshToken=${cookies?.refreshToken || ''}`
    : '/login';

  return {
    redirect: {
      destination,
      permanent: false,
    },
  };
}
