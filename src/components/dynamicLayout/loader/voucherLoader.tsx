import React from 'react';

import Grid from './grid';
import GridBasic from './GridBasic';

const VoucherLoader = () => {
  return (
    <div className="flex flex-col gap-6 bg-white-0">
      <GridBasic />
      <Grid />
      <Grid />
      <Grid />
    </div>
  );
};

export default VoucherLoader;
