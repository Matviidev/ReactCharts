// NoDataChart.tsx
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
  type ChartData,
  Chart,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import ChartContainer from './UI/ChartContainer';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Custom plugin for rendering "No Data" labels
const noDataPlugin = {
  id: 'noData',
  afterDatasetsDraw: (chart: Chart<'bar'>) => {
    const {
      ctx,
      data,
      chartArea: { top, height, width },
      scales,
    } = chart;

    ctx.save();

    const xScale = scales['x'];
    if (!xScale) return;

    const difference = xScale.max - xScale.min + 1;
    const segment = width / difference;

    data.datasets[0].data.forEach((datapoint, index) => {
      if (datapoint === null) {
        ctx.fillStyle = 'rgba(102, 102, 102, 1)';
        ctx.fillRect(
          xScale.getPixelForValue(index) - segment / 2,
          top,
          segment,
          height
        );

        const angle = Math.PI / 180;
        ctx.save();
        ctx.translate(xScale.getPixelForValue(index), top + height / 2);
        ctx.rotate(-90 * angle);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.fillText('No Data', 0, 0);
        ctx.restore();
      }
    });

    ctx.restore();
  },
};

const data: ChartData<'bar'> = {
  labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
  datasets: [
    {
      label: '# of Votes',
      data: [12, null, 3, null, 9, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    },
  ],
};

const options: ChartOptions<'bar'> = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'No Data Chart Example',
    },
  },
  scales: {
    x: {
      min: 0,
      max: 4,
    },
    y: {
      beginAtZero: true,
    },
  },
};

const NoDataChart: React.FC = () => {
  return (
    <ChartContainer title="No data chart">
      <Bar data={data} options={options} plugins={[noDataPlugin]} />
    </ChartContainer>
  );
};

export default NoDataChart;
