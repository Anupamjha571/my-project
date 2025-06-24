import React from 'react';

import CircleChart from '@/components/circle-chart';

import Card from '../card';

const RetailerSummary = ({ statusData }) => {
  return (
    <Card heading={'Retailers summary'}>
      {statusData?.map((ele, i: number) => {
        return (
          <div
            className={`mt-4 w-full rounded-2xl border border-solid border-gray-c13 p-3 ${
              i === 0 ? 'bg-blue-c18' : 'bg-white-0'
            }`}
            key={i}
          >
            <div
              className={`flex items-center gap-2 ${
                i === 0 ? 'text-white-0' : 'text-black-100'
              }`}
            >
              <div className="w-20">
                <CircleChart
                  seriesNo={[ele?.retailerCount]}
                  color={`${i === 0 ? '#FFFFFF' : '#6976EB'}`}
                />
              </div>
              <div>
                <h1 className="text-lg font-semibold">{ele?.retailerCount}</h1>
                <p className="text-xs font-normal">
                  {ele?.name ? ele?.name : ''}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </Card>
  );
};

export default RetailerSummary;
