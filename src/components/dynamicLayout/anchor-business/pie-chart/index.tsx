import dynamic from 'next/dynamic';
import React, { useMemo, useState } from 'react';

import { formatCurrency } from '@/utils/helper';

const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

interface PieChartProps {
  series: number[];
  labels: string[];
  colors: string[];
}

const PieChart: React.FC<PieChartProps> = ({ series, labels, colors }) => {
  const [chartOptions, setChartOptions] = useState({
    series,
    options: {
      chart: {
        type: 'donut',
      },
      colors,
      labels,
      legend: {
        show: false, // Hides the legend
      },
      plotOptions: {
        pie: {
          dataLabels: {
            enabled: true, // Disables the data labels
          },
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    },
  });

  return (
    <div className="w-4/5">
      <div id="chart">
        <ReactApexChart
          options={chartOptions.options}
          series={chartOptions.series}
          type="donut"
        />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

interface ColumnChartProps {
  categories?: string[];
  data?: string[] | number[];
  title: string;
  className?: string;
}

export const ColumnChart: React.FC<ColumnChartProps> = ({
  categories,
  data,
  title,
  className = '',
}) => {
  const chartOptions = useMemo(() => {
    return {
      series: [
        {
          name: 'Revenue',
          data,
        },
      ],
      options: {
        chart: {
          height: 600,
          type: 'bar',
        },
        plotOptions: {
          bar: {
            borderRadius: 0,
            columnWidth: '40%',
            dataLabels: {
              position: 'top',
            },
          },
        },
        dataLabels: {
          enabled: false,
          formatter(val) {
            return `₹${formatCurrency(val)}`;
          },
          offsetY: -180,
          style: {
            fontSize: '12px',
            colors: ['#304758'],
          },
        },

        xaxis: {
          categories,
          position: 'bottom',
          axisBorder: {
            show: true,
          },
          axisTicks: {
            show: true,
          },
          crosshairs: {
            fill: {
              type: 'gradient',
              gradient: {
                colorFrom: '#D8E3F0',
                colorTo: '#BED1E6',
                stops: [0, 100],
                opacityFrom: 0.8,
                opacityTo: 1,
              },
            },
          },
          tooltip: {
            enabled: true,
          },
        },
        yaxis: {
          title: { text: 'Spend', style: { fontSize: '18px' }, offsetX: -10 },
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            show: true,
            formatter(val) {
              return `₹${formatCurrency(val)}`;
            },
          },
        },
      },
    };
  }, [categories, data]);

  return (
    <div className={`w-2/3 sm:w-full ${className}`}>
      <div id="chart">
        <ReactApexChart
          options={chartOptions.options}
          series={chartOptions.series}
          type="bar"
          height={600}
        />
      </div>
      <div id="html-dist"></div>
      <header className="text-center text-lg font-semibold text-black-100">
        {title}
      </header>
    </div>
  );
};

export default PieChart;
