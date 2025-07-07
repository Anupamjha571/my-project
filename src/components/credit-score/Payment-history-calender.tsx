/* eslint-disable no-nested-ternary */
import moment from 'moment';
import React, { useMemo } from 'react';

import { months } from '@/utils/constants';
import type { PaymentHistoryProps } from '@/utils/interfaceConstants';

const PaymentHistoryCalender: React.FC<PaymentHistoryProps> = ({
  chartData,
}) => {
  const data = useMemo(() => {
    const res =
      chartData?.length > 0 &&
      chartData?.reduce((acc, cur) => {
        const currYear = cur.month.split(':');
        if (currYear[1] !== undefined) {
          if (acc[currYear[1]]) {
            const monthsData = acc[currYear[1]];
            const monthIndex = months[currYear[0] as keyof typeof months];
            if (monthIndex !== undefined && monthsData) {
              monthsData[monthIndex] = cur.value;
            }
            acc[currYear[1]] = monthsData!;
          } else {
            const monthsData = Array(12).fill('');
            const monthIndex = months[currYear[0] as keyof typeof months];
            if (monthIndex !== undefined) {
              monthsData[monthIndex] = cur.value;
            }
            acc[currYear[1]] = monthsData;
          }
        }
        return acc;
      }, {} as Record<string, string[]>);
    const chartResult = Object.keys(res ?? {}).map((ele) => ({
      year: ele,
      months: res?.[ele],
    }));
    return chartResult;
  }, [chartData]);

  const totalOnTime =
    data?.length > 0 &&
    data
      ?.map(
        (d) =>
          d.months?.filter(
            (month: string) =>
              month?.startsWith('000') || month?.startsWith('XXX')
          )?.length
      )
      ?.reduce((acc, curr) => acc + curr, 0);
  const totalNotIncludeMonths =
    data?.length > 0 &&
    data
      ?.map((d) => d.months?.filter((month: string) => month === '')?.length)
      ?.reduce((acc, curr) => acc + curr, 0);
  const totalDelayed = data.length * 12 - (totalNotIncludeMonths + totalOnTime);

  if (!chartData || chartData?.length === 0) {
    return <div className="text-center text-xs">No history available!</div>;
  }
  return (
    <div className="">
      <div
        className="mb-2 grid items-center"
        style={{
          gridTemplateColumns: 'repeat(13, minmax(0, 1fr))',
        }}
      >
        <div></div>
        {moment?.monthsShort()?.map((month) => (
          <div
            key={month}
            className="col-span-1 text-center text-xxs font-medium text-black-10/50"
          >
            {month}
          </div>
        ))}
      </div>
      {data?.map((row) => (
        <div
          style={{
            gridTemplateColumns: 'repeat(13, minmax(0, 1fr))',
          }}
          key={row.year}
          className="mb-2 grid items-center"
        >
          <div className="text-xxs font-medium  text-black-10">{row.year}</div>
          {row?.months?.map((item, i) => (
            <div key={i} className="flex justify-center">
              <div
                className={`size-2 rounded-full ${
                  item?.startsWith('000') || item?.startsWith('XXX')
                    ? 'bg-green-600'
                    : item === ''
                    ? 'bg-gray-300'
                    : 'bg-red-500'
                }`}
              ></div>
            </div>
          ))}
        </div>
      ))}
      <div className="ml-6 mt-5 flex items-center gap-4 text-xxs">
        <div className="flex items-center gap-1">
          <div className="size-2 rounded-full bg-green-600"></div>
          <div className="text-blue-c7">{`${totalOnTime} on Time`}</div>
        </div>
        <div className="flex items-center gap-1">
          <div className="size-2 rounded-full bg-red-500"></div>
          <div className="text-blue-c7">{`${totalDelayed} delayed`}</div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistoryCalender;
