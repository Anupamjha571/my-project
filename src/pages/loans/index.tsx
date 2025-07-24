import React from 'react';

import ProfilesUi from '@/components/ProfilesUi';
import GlobalTemplate from '@/templates/GlobalTemplate';

const Loans = () => {
  return (
    <GlobalTemplate
      meta={null}
      // tColor={'#000000'}
      pageTitle={'Loans'}
      showHeader={true}
      bodyClassName="!bg-white-0"
      limit={true}
    >
      <ProfilesUi hideHeader={true} />
    </GlobalTemplate>
  );
};

export default Loans;
