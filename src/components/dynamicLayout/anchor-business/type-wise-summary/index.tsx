import React, { useEffect, useState } from 'react';

import { RetailerPieChartColor } from '@/utils/constants';
import { TitleCaseCapitalize } from '@/utils/helper';

import Card from '../card';
import PieChart from '../pie-chart';

const TypeSummary = ({ anchorRetailerData }) => {
  const [totalAnchorRetailers, setTotalAnchorRetailers] = useState(0);

  useEffect(() => {
    if (anchorRetailerData?.length) {
      const totalRetailerCount = anchorRetailerData.reduce((total, item) => {
        return total + item?.totalLimitProvided;
      }, 0);
      setTotalAnchorRetailers(totalRetailerCount);
    }
  }, [anchorRetailerData]);

  return (
    <Card heading={'Type summary'}>
      <PieChart
        series={anchorRetailerData?.map((item) => item?.totalLimitProvided)}
        labels={anchorRetailerData?.map((item) => item?.name || 'Others')}
        colors={RetailerPieChartColor}
      />
      {anchorRetailerData?.map?.((ele, i: number) => {
        function calcuatePercentage(num: number) {
          return Math.round((num / totalAnchorRetailers) * 100);
        }
        return (
          <div
            key={i}
            style={{
              backgroundColor: RetailerPieChartColor[i],
            }}
            className={`mt-3 flex w-full items-center gap-5 rounded-lg px-4 py-2 text-white-0`}
          >
            <span className="text-xl font-medium">
              {ele?.totalLimitProvided
                ? `${calcuatePercentage(ele?.totalLimitProvided)} %`
                : 0}
            </span>
            <span className="text-xs font-medium">
              {ele?.name ? TitleCaseCapitalize(ele?.name) : 'Others'}
            </span>
          </div>
        );
      })}
    </Card>
  );
};

export default TypeSummary;
