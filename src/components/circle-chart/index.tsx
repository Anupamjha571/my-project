import dynamic from 'next/dynamic';
import React, { useState } from 'react';

const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

interface CircleChartProps {
  seriesNo: number[];
  color: string;
}

const CircleChart: React.FC<CircleChartProps> = ({ seriesNo, color }) => {
  const [series] = useState(seriesNo);
  const [options] = useState({
    chart: {
      height: 80, // Set the chart height to 80px
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%',
        },
        dataLabels: {
          show: false, // Hide the text in the center
        },
      },
    },
    colors: [color],
  });

  return (
    <div>
      <div id="chart">
        <ReactApexChart
          options={options}
          series={series}
          type="radialBar"
          height={350}
        />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default CircleChart;
