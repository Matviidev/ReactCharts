import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
  type TooltipItem,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import ChartContainer from './UI/ChartContainer';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const WaterfallChart: React.FC = () => {
  // Data for the chart
  const data: ChartData<'bar'> = {
    labels: [
      'Red',
      'Blue',
      'Yellow',
      'Green',
      'Purple',
      'Orange',
      'Black',
      'Next Color',
    ],
    datasets: [
      {
        label: '# of Votes',
        data: [12, -16, 2, -3, 1, 6, 6, -5], // Differences between values
        backgroundColor: [
          'rgba(0, 0, 0, 0.2)', // First bar (black)
          'rgba(255, 99, 132, 0.2)', // Negative (red)
          'rgba(75, 192, 192, 0.2)', // Positive (green)
          'rgba(255, 99, 132, 0.2)', // Negative (red)
          'rgba(75, 192, 192, 0.2)', // Positive (green)
          'rgba(75, 192, 192, 0.2)', // Positive (green)
          'rgba(75, 192, 192, 0.2)', // Positive (green)
          'rgba(0, 0, 0, 0.2)', // Last bar (black)
        ],
        borderColor: [
          'rgba(0, 0, 0, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(0, 0, 0, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Calculate cumulative values for the waterfall effect
  const cumulativeValues: number[] = [0];
  data.datasets[0].data.forEach((value, index) => {
    if (typeof value === 'number') {
      cumulativeValues.push(cumulativeValues[index] + value);
    }
  });

  // Options for the chart
  const options: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Waterfall Chart',
      },
      datalabels: {
        color: '#000',
        anchor: 'end' as const,
        align: 'top' as const,
        formatter: (value: number) => {
          return `Votes: ${Math.abs(value)}`;
        },
      },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<'bar'>) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: ${value > 0 ? '+' : ''}${value}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Cumulative Votes',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Categories',
        },
      },
    },
  };

  return (
    <ChartContainer title="Waterfall Chart">
      <Bar data={data} options={options} />
    </ChartContainer>
  );
};

export default WaterfallChart;
