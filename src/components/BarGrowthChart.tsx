import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  type ChartOptions,
  type ChartData,
  Chart as ChartType,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import ChartContainer from './UI/ChartContainer';

type ParsedBar = { x: number; y: number };
type ArrowParsed = { _custom: { start: number; end: number } };

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

const barGrowthIndicator = {
  id: 'barGrowthIndicator',
  afterDatasetsDraw(chart: ChartType) {
    const { ctx } = chart;

    const redBars = chart.getDatasetMeta(0)._parsed as ParsedBar[];
    const arrowBars = chart.getDatasetMeta(1)._parsed as ArrowParsed[];

    if (!arrowBars || chart.getDatasetMeta(1).hidden) return;

    const deltaPercentage: string[] = [];

    for (let i = 0; i < redBars.length - 1; i++) {
      const basis = redBars[i].y;
      const delta = redBars[i + 1].y;
      const percentage = (delta / basis) * 100 - 100;
      deltaPercentage.push(percentage.toFixed(1));
    }

    for (let a = 0; a < deltaPercentage.length; a++) {
      const { start, end } = arrowBars[a]._custom;

      const arrowMeta = chart.getDatasetMeta(1).data[a];
      const barMetaNext = chart.getDatasetMeta(0).data[a + 1];

      if (end >= start) {
        // Up arrow
        ctx.beginPath();
        ctx.moveTo(arrowMeta.x, arrowMeta.y - 2);
        ctx.lineTo(arrowMeta.x - 5, arrowMeta.y + 5);
        ctx.lineTo(arrowMeta.x + 5, arrowMeta.y + 5);
        ctx.fillStyle = 'black';
        ctx.fill();

        ctx.font = '10px Arial';
        ctx.fillStyle = 'green';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${deltaPercentage[a]}%`,
          arrowMeta.x + 2.5,
          arrowMeta.y - 10
        );
      } else {
        // Down arrow
        ctx.beginPath();
        ctx.moveTo(arrowMeta.x, barMetaNext.y + 3);
        ctx.lineTo(arrowMeta.x - 5, barMetaNext.y - 5);
        ctx.lineTo(arrowMeta.x + 5, barMetaNext.y - 5);
        ctx.fillStyle = 'black';
        ctx.fill();

        ctx.font = '10px Arial';
        ctx.fillStyle = 'red';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${deltaPercentage[a]}%`,
          arrowMeta.x + 2.5,
          barMetaNext.y + 12
        );
      }
    }
  },
};

const BarGrowthChart: React.FC = () => {
  const data: ChartData<'bar'> = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: 'Red Bar',
        data: [
          [0, 12],
          [0, 19],
          [0, 3],
          [0, 5],
          [0, 2],
          [0, 3],
        ],
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
      {
        label: 'Arrow Bar',
        data: [
          [12, 19],
          [19, 3],
          [3, 5],
          [5, 2],
          [2, 3],
        ],
        backgroundColor: 'rgba(0, 0, 0, 1)',
        borderColor: 'rgba(0, 0, 0, 1)',
        barPercentage: 0.05,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      tooltip: {
        filter: (tooltipItem) => {
          // only show tooltips for the first dataset
          return tooltipItem.datasetIndex === 0;
        },
      },
    },
    scales: {
      y: {
        grace: '5%',
        beginAtZero: true,
      },
    },
  };

  return (
    <ChartContainer title="Bar Growth Chart">
      <Bar data={data} options={options} plugins={[barGrowthIndicator]} />
    </ChartContainer>
  );
};

export default BarGrowthChart;
