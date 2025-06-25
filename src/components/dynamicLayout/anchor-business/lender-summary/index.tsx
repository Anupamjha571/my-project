import React, { useMemo } from 'react';

import { PieChartColors } from '@/utils/constants';
import { formatCurrency, TitleCaseCapitalize } from '@/utils/helper';

import Card from '../card';
import PieChart from '../pie-chart';

const LenderSummary = ({ anchorLenderData, limit }) => {
  const pieChartLegendColumns = useMemo(() => ['', 'Lender Name', 'Limit'], []);
  return (
    <Card heading={'Lender summary'}>
      <PieChart
        series={anchorLenderData?.map((item) => item?.totalLimitProvided)}
        labels={anchorLenderData?.map((item) => item?.name || 'Others')}
        colors={PieChartColors}
      />

      <table className="w-full overflow-y-auto !text-sm">
        <thead>
          <tr>
            {pieChartLegendColumns.map((ele, i) => (
              <th
                key={i}
                className="mb-1 border-b border-solid border-gray-c18 pb-3 text-xs font-medium text-gray-c18"
              >
                {ele}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {anchorLenderData?.map((item, i: number) => {
            return (
              <tr className="text-center sm:text-end" key={i}>
                <td>
                  <div
                    style={{ backgroundColor: PieChartColors[i] }}
                    className={`size-3 rounded-[50px]`}
                  ></div>
                </td>
                <td className="group relative max-w-[100px]">
                  <span className="z-[799] block truncate">
                    {item?.name ? TitleCaseCapitalize(item?.name) : 'Others'}
                  </span>
                </td>
                <td>
                  {item?.totalLimitProvided
                    ? formatCurrency(item?.totalLimitProvided)
                    : 0}
                </td>
                {/* <td>{item?.percentage} %</td> */}
              </tr>
            );
          })}
        </tbody>
      </table>
      {limit?.totalDisbursementAmount ? (
        <div className="mt-4 flex justify-between text-xs text-black-10">
          <span className="font-semibold">Limit Disbursed: </span>{' '}
          <span className="font-normal">
            Rs. {formatCurrency(limit?.totalDisbursementAmount)}
          </span>
        </div>
      ) : (
        ''
      )}
    </Card>
  );
};

export default LenderSummary;
