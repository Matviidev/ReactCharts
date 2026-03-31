import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Bar } from 'react-chartjs-2';
import ChartContainer from './UI/ChartContainer';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

interface ChartCardProps {
  title?: string;
  labels: string[];
  datasetLabel: string;
  data: number[] | number[][];
  backgroundColor?: string[];
  borderColor?: string[];
}

const ChartCard: React.FC<ChartCardProps> = ({
  title = 'Chart JS 3.6.0',
  labels,
  datasetLabel,
  data,
  backgroundColor = [
    'rgba(255, 99, 132, 0.2)',
    'rgba(54, 162, 235, 0.2)',
    'rgba(255, 206, 86, 0.2)',
    'rgba(75, 192, 192, 0.2)',
    'rgba(153, 102, 255, 0.2)',
    'rgba(255, 159, 64, 0.2)',
  ],
  borderColor = [
    'rgba(255, 99, 132, 1)',
    'rgba(54, 162, 235, 1)',
    'rgba(255, 206, 86, 1)',
    'rgba(75, 192, 192, 1)',
    'rgba(153, 102, 255, 1)',
    'rgba(255, 159, 64, 1)',
  ],
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: datasetLabel,
        data,
        backgroundColor,
        borderColor,
        borderWidth: 1,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      datalabels: {
        color: '#000',
        anchor: 'end' as const,
        align: 'top' as const,
      },
      legend: {
        display: true,
        position: 'top' as const,
      },
      title: {
        display: false,
        text: title,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <ChartContainer title="Chart">
      <Bar data={chartData} options={options} />
    </ChartContainer>
  );
};

export default ChartCard;
