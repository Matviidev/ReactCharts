import React, { useEffect, useRef } from 'react';
import {
  Chart,
  type ChartData,
  type ChartOptions,
  type ChartConfiguration,
  BarElement,
} from 'chart.js';
import ChartContainer from './UI/ChartContainer';

// --- plugin for rounded progress bar

const roundedProgressBar = {
  id: 'roundedProgressBar',
  beforeDatasetsDraw(chart: Chart<'bar'>) {
    const {
      ctx,
      data,
      chartArea: { top, left, right, width, height },
    } = chart;

    ctx.save();

    const segmentHeight = height / (data.labels?.length ?? 1);

    // assert dataset meta elements as BarElement[]
    const bars = chart.getDatasetMeta(0).data as BarElement[];

    bars.forEach((datapoint, index) => {
      // position the bar manually
      datapoint.y = top + segmentHeight * (index + 0.9);

      // label text
      ctx.font = '12px sans-serif';
      ctx.fillStyle = 'rgba(102, 102, 102, 1)';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(String(data.labels?.[index]), left, datapoint.y - 15);

      // value text
      ctx.font = 'bold 15px sans-serif';
      ctx.fillStyle =
        typeof datapoint.options.backgroundColor === 'string'
          ? datapoint.options.backgroundColor
          : 'rgba(0,0,0,1)';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillText(
        String(data.datasets[0].data[index]),
        right,
        datapoint.y - 15
      );

      // background shadow / bar line
      ctx.beginPath();
      ctx.strokeStyle =
        typeof datapoint.options.borderColor === 'string'
          ? datapoint.options.borderColor
          : 'rgba(0,0,0,1)';
      ctx.fillStyle = ctx.strokeStyle;

      ctx.lineJoin = 'round';
      ctx.lineWidth = 1;
      ctx.strokeRect(left, datapoint.y, width, 1);

      ctx.restore();
    });
  },
};

const ProgressBarChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const data: ChartData<'bar'> = {
      labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
      datasets: [
        {
          label: '# of Votes',
          data: [12, 19, 3, 5, 2, 3],
          backgroundColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)',
          ],
          borderColor: [
            'rgba(255, 99, 132, 0.2)',
            'rgba(54, 162, 235, 0.2)',
            'rgba(255, 206, 86, 0.2)',
            'rgba(75, 192, 192, 0.2)',
            'rgba(153, 102, 255, 0.2)',
            'rgba(255, 159, 64, 0.2)',
          ],
          borderWidth: 0,
          barPercentage: 0.1,
          borderSkipped: false as const,
          borderRadius: 10,
          categoryPercentage: 0.8,
        },
      ],
    };

    const options: ChartOptions<'bar'> = {
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: {
            display: false, // hides grid lines
            drawTicks: false,
            drawOnChartArea: false,
          },
          border: {
            color: 'transparent', // <-- here on the axis, not in grid
            width: 0,
          },
          ticks: { display: false },
        },
        y: {
          beginAtZero: true,
          grid: {
            display: false,
            drawTicks: false,
            drawOnChartArea: false,
          },
          border: {
            color: 'transparent',
            width: 0,
          },
          ticks: { display: false },
        },
      },
    };

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data,
      options,
      plugins: [roundedProgressBar],
    };

    // destroy old chart if re-render
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(chartRef.current, config);

    return () => {
      chartInstance.current?.destroy();
    };
  }, []);

  return (
    <ChartContainer title="Progress Bar Chart">
      <canvas ref={chartRef} />
    </ChartContainer>
  );
};

export default ProgressBarChart;
