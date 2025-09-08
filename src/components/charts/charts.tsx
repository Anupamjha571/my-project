import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

export const DataLabelBar = ({ data, categories, title }) => {
  const chartData = {
    series: [
      {
        data: data?.length > 0 ? data : [],
      },
    ],
    options: {
      chart: {
        type: 'bar',
        height: 380,
      },
      plotOptions: {
        bar: {
          barHeight: '100%',
          distributed: true,
          horizontal: true,
          dataLabels: {
            position: 'bottom',
          },
        },
      },
      dataLabels: {
        enabled: true,
        textAnchor: 'start',
        style: {
          colors: ['#fff'],
        },
        formatter(val, opt) {
          return `${opt.w.globals.labels[opt.dataPointIndex]}:  ${val}%`;
        },
        offsetX: 0,
        dropShadow: {
          enabled: true,
        },
      },
      stroke: {
        width: 1,
        colors: ['#fff'],
      },
      xaxis: {
        categories: categories?.length > 0 ? categories : [],
      },
      yaxis: {
        labels: {
          show: false,
        },
      },
      title: {
        text: title || '',
        // align: 'center',
        floating: true,
      },
      subtitle: {
        text: '',
        // align: 'center',
      },
      tooltip: {
        theme: 'dark',
        x: {
          show: false,
        },
        y: {
          title: {
            formatter() {
              return '';
            },
          },
        },
      },
    },
  };

  return (
    <Chart
      options={chartData.options}
      series={chartData.series}
      type="bar"
      height={300}
    />
  );
};

export const DataLabelColumnChart = ({ data, categories, title }) => {
  const chartData = {
    series: [
      {
        data: data?.length > 0 ? data : [],
      },
    ],
    options: {
      title: {
        text: title || '',
        // align: 'center',
        floating: true,
      },
      tooltip: {
        theme: 'dark',
        x: {
          show: false,
        },
        y: {
          title: {
            formatter(val) {
              return 'Orders:';
            },
          },
        },
      },
      chart: {
        height: 350,
        type: 'bar',
        events: {
          click(chart, w, e) {},
        },
      },
      plotOptions: {
        bar: {
          columnWidth: '45%',
          distributed: true,
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false,
      },

      xaxis: {
        categories: categories?.length > 0 ? categories : [],
        labels: {
          style: {
            fontSize: '12px',
          },
        },
      },
    },
  };

  return (
    <Chart
      options={chartData.options}
      series={chartData.series}
      type="bar"
      height={300}
    />
  );
};

export const RadialChart = ({ series, label }) => {
  const total = series.reduce((acc, ele) => {
    return acc + ele;
  }, 0);
  function valueToPercent(value) {
    return ((value * 100) / total).toFixed(2);
  }
  const chartData = {
    series: series?.map((ele) => valueToPercent(ele)),
    options: {
      chart: {
        height: 350,
        type: 'radialBar',
      },
      fill: {
        colors: ['#72C7FF', '#4879F5', '#4DE6A4', '#FDBA48', '#FF6277'],
      },

      plotOptions: {
        radialBar: {
          dataLabels: {
            name: {
              fontSize: '16px',
            },
            value: {
              fontSize: '16px',
              color: '#808191',
            },
            total: {
              show: true,
              fontSize: '12px',
              label: 'Total',
              formatter(w) {
                return total;
              },
            },
          },
        },
      },
      labels: label,
    },
  };

  return (
    <Chart
      options={chartData.options}
      series={chartData.series}
      type="radialBar"
      height={300}
    />
  );
};

export const LineChart = ({ name, data, categories }) => {
  const chartData = {
    series: [
      {
        name: 'Avg Call Time',
        // data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
        data,
      },
    ],
    options: {
      chart: {
        height: 350,
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'straight',
      },
      title: {
        text: name,
        align: 'left',
      },
      xaxis: {
        categories,
        // categories: [
        //   'Jan',
        //   'Feb',
        //   'Mar',
        //   'Apr',
        //   'May',
        //   'Jun',
        //   'Jul',
        //   'Aug',
        //   'Sep',
        // ],
      },
    },
  };

  return (
    <Chart
      options={chartData.options}
      series={chartData.series}
      type="line"
      height={250}
      className="flex items-center"
    />
  );
};

interface MultichartInterface {
  series: { name: string; data: number[] }[];
  categories?: [Date | number | string];
  date?: Date;
}
export const MultilineChart = ({
  series,
  categories,
  date,
}: MultichartInterface) => {
  const state = useMemo(
    () => ({
      options: {
        chart: {
          height: 350,
          type: 'area',
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: 'smooth',
        },
        xaxis: {
          type: 'category',
          categories: categories || [],
          labels: {
            formatter: (value) => value, // Ensure the labels are shown in yyyy-MM
          },
        },
        tooltip: {
          x: {
            format: 'MM-yyyy',
          },
        },
      },
    }),
    [categories]
  );

  return (
    <div id="chart">
      <Chart
        options={state.options}
        series={series || []}
        type="area"
        height={300}
      />
    </div>
  );
};
