import React, { useEffect, useRef } from 'react';
import {
  Chart,
  type ChartData,
  type ChartOptions,
  type ChartConfiguration,
  type ChartDataset,
  type Plugin,
} from 'chart.js';
import ChartContainer from './UI/ChartContainer';

// --- custom plugin for vertical background

interface VerticalBackgroundOptions {
  barBackground?: string;
}

const verticalBackground: Plugin<'bar', VerticalBackgroundOptions> = {
  id: 'verticalBackground',
  beforeDatasetsDraw(chart) {
    const {
      ctx,
      chartArea: { left, width, height },
      scales: { y },
    } = chart;

    const dataset = chart.data.datasets[0] as ChartDataset<'bar', number[]> & {
      barPercentage?: number;
      categoryPercentage?: number;
    };

    const barPercentage = dataset.barPercentage ?? 0.9;
    const categoryPercentage = dataset.categoryPercentage ?? 0.8;

    const displayDataPoints =
      y.max - y.min + 1 || chart.data.labels?.length || 0;

    const barWidth =
      (height / displayDataPoints) * barPercentage * categoryPercentage;

    ctx.save();
    ctx.fillStyle = 'lightgray';

    for (let i = y.min; i <= displayDataPoints; i++) {
      const yCoor = y.getPixelForValue(i);
      ctx.fillRect(left, yCoor - barWidth / 2, width, barWidth);
    }

    ctx.restore();
  },
};

const TrackbarChart: React.FC = () => {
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
          barPercentage: 0.2,
          categoryPercentage: 0.2,
        },
      ],
    };

    const options: ChartOptions<'bar'> = {
      indexAxis: 'y',
      scales: {
        y: {
          min: 1,
          max: 2,
          beginAtZero: true,
        },
      },
      plugins: {
        legend: { display: false },
      },
    };

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data,
      options,
      plugins: [verticalBackground],
    };

    // cleanup old chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(chartRef.current, config);

    return () => {
      chartInstance.current?.destroy();
    };
  }, []);

  return (
    <ChartContainer title="TrackBarChart">
      <canvas ref={chartRef} />
    </ChartContainer>
  );
};

export default TrackbarChart;
