import React from 'react';

import DownloadImg from '@/public/download-icon.svg';

import CardLayout from '../card-layout';

const Integration = () => (
  <div className="my-9">
    <CardLayout heading="API Integration" img={DownloadImg}>
      <div className="flex flex-col items-start">
        <label className="mb-7 mt-5 text-xs font-medium text-blue-c7 opacity-70">
          Access SDK plugins and APIs to kickstart your integration.
        </label>

        <a
          className="rounded-[11px] border border-solid border-blue-c8 px-3 py-2 text-xs font-medium text-blue-c8"
          href="https://docs.kredmint.in/#product-flow"
          target="_blank"
        >
          View document
        </a>
      </div>
    </CardLayout>
  </div>
);

export default Integration;
