import React from 'react';

import Header from '@/components/header';

import Card from '../../components/loans-review-components/card';
import OverAllLimit from '../../components/loans-review-components/over-all-limit';

const Profiles = () => {
  return (
    <div className="text-black-1000">
      <Header headerText={'Invoice Discounting'} />
      <div className="bg-gray-c2">
        <OverAllLimit />

        <div className="flex flex-col gap-3 bg-white-0 px-4 py-6">
          <header className="text-sm font-medium">Ongoing limits (2) </header>
          <div className="flex flex-col gap-2">
            <Card />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profiles;
