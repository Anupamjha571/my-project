import Head from 'next/head';
import React from 'react';

import ProfilesUi from '@/components/ProfilesUi';
import GlobalTemplate from '@/templates/GlobalTemplate';
import { META_TITLE } from '@/utils/constants';

const Loans = () => {
  return (
    <div>
      <Head>
        <title>{META_TITLE.LOANS}</title>
      </Head>
      <GlobalTemplate
        meta={null}
        // tColor={'#000000'}
        pageTitle={'Loans'}
        showHeader={true}
        bodyClassName="!bg-white-0"
      >
        <ProfilesUi hideHeader={true} />
      </GlobalTemplate>
    </div>
  );
};

export default Loans;
