import React, { useEffect, useRef } from 'react';
import {
  Chart,
  type ChartData,
  type ChartOptions,
  type ChartConfiguration,
  ArcElement,
} from 'chart.js';
import ChartContainer from './UI/ChartContainer';

// --- custom plugin for drawing labels
const barLabels = {
  id: 'barLabels',
  beforeDatasetsDraw(chart: Chart<'doughnut'>) {
    const { ctx, data } = chart;
    ctx.save();

    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    data.datasets.forEach((dataset, datasetIndex) => {
      const meta = chart.getDatasetMeta(datasetIndex);

      const arcs = meta.data as ArcElement[];

      arcs.forEach((arc, index) => {
        const label = dataset.label ?? '';
        const value = dataset.data[index];

        if (value === null || value === undefined) return;

        const innerRadius = arc.innerRadius ?? 0;
        const outerRadius = arc.outerRadius ?? 0;
        const thickness = outerRadius - innerRadius;

        const x = arc.x ?? 0;
        const y = arc.y ?? 0;

        ctx.fillStyle = Array.isArray(dataset.backgroundColor)
          ? (dataset.backgroundColor[index] as string)
          : (dataset.backgroundColor as string) ?? 'black';

        ctx.fillText(label, x - 5, y - innerRadius - thickness / 2);
      });
    });

    ctx.restore();
  },
};

const RadialBarChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const values = [15, 30, 3];
    const maxValue = Math.max(...values);

    const data: ChartData<'doughnut'> = {
      datasets: [
        {
          label: 'Red',
          data: [15],
          backgroundColor: ['rgba(255, 99, 132, 1)'],
          borderColor: ['white'],
          borderWidth: 1,
          // Type the context as ArcElement
          circumference: (15 / maxValue) * 270,
        },
        {
          label: 'Blue',
          data: [30],
          backgroundColor: ['rgba(54, 162, 235, 1)'],
          borderColor: ['white'],
          borderWidth: 1,
          circumference: (30 / maxValue) * 270,
        },
        {
          label: 'Yellow',
          data: [3],
          backgroundColor: ['rgba(255, 159, 64, 1)'],
          borderColor: ['white'],
          borderWidth: 1,
          circumference: (3 / maxValue) * 270,
        },
      ],
    };

    const options: ChartOptions<'doughnut'> = {
      cutout: '85%',
      plugins: {
        legend: { display: false },
      },
    };

    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data,
      options,
      plugins: [barLabels],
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
    <ChartContainer title="Radial Bar Chart">
      <canvas ref={chartRef} />
    </ChartContainer>
  );
};

export default RadialBarChart;
