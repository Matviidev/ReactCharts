import { useEffect, useRef } from 'react';
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
  type Plugin,
  DoughnutController,
} from 'chart.js';
import ChartContainer from './UI/ChartContainer';

// Register Chart.js components
Chart.register(ArcElement, DoughnutController, Tooltip, Legend);

const DoughnutChart = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const data: ChartData<'doughnut'> = {
      labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
      datasets: [
        {
          label: '# of Votes',
          data: [12, 19, 3, 5, 2, 3],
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

    // Plugin to render hovered label + value in the center
    const hoverLabels: Plugin<'doughnut'> = {
      id: 'hoverLabels',
      afterDatasetsDraw(chart) {
        const {
          ctx,
          chartArea: { width, height },
        } = chart;
        ctx.save();

        if (chart.getActiveElements().length > 0) {
          const active = chart.getActiveElements()[0];
          const label = chart.data.labels?.[active.index] as string;
          const value = chart.data.datasets[active.datasetIndex].data[
            active.index
          ] as number;
          const dataset = chart.data.datasets[active.datasetIndex];
          const borderColors = dataset.borderColor as string[] | undefined;

          const color = borderColors ? borderColors[active.index] : '#000';

          ctx.font = 'bolder 40px Arial';
          ctx.fillStyle = color;
          ctx.textAlign = 'center';
          ctx.fillText(`${label}: $${value}`, width / 2, height / 2 + 20);
        }

        ctx.restore();
      },
    };

    const options: ChartOptions<'doughnut'> = {
      plugins: {
        legend: {
          display: false,
        },
      },
    };

    if (canvasRef.current) {
      chartRef.current = new Chart(canvasRef.current, {
        type: 'doughnut',
        data,
        options,
        plugins: [hoverLabels],
      });
    }

    return () => {
      chartRef.current?.destroy();
    };
  }, []);

  return (
    <ChartContainer title="Doughnut Chart">
      <canvas ref={canvasRef}></canvas>
    </ChartContainer>
  );
};

export default DoughnutChart;
