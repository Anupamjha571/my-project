import React from 'react';

import Logout from '../logout-option';

const DashboardHeader = () => {
  return (
    <header className="flex items-center justify-between border-t border-solid border-gray-c19 bg-white-0 p-7">
      <h1 className="text-lg font-semibold text-black-10">Dashboard</h1>
      <Logout />
    </header>
  );
};

export default DashboardHeader;
