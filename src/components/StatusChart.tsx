'use client';

import { useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Chart,
  type ChartData,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import ChartContainer from './UI/ChartContainer';

// register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export default function StatusChart() {
  const chartRef = useRef<Chart<'line', number[], unknown> | null>(null);
  const [status, setStatus] = useState<string>('...');

  // initial data
  const initialData: ChartData<'line', number[], unknown> = {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [
      {
        label: '# of Votes',
        data: [12, 19, 3, 5, 2, 2],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.3,
      },
    ],
  };

  // custom plugin
  const statusChecker = {
    id: 'statusChecker',
    beforeDatasetsDraw(chart: Chart<'line', number[], unknown>) {
      const {
        ctx,
        chartArea: { left, right },
        scales: { y },
      } = chart;

      ctx.save();

      drawLine(12, 'rgba(255, 99, 132, 1)');
      drawLine(4, 'rgba(255, 206, 86, 1)');

      ctx.restore();

      function drawLine(yValue: number, color: string) {
        ctx.beginPath();
        ctx.lineWidth = 3;
        ctx.strokeStyle = color;
        ctx.moveTo(left, y.getPixelForValue(yValue));
        ctx.lineTo(right, y.getPixelForValue(yValue));
        ctx.stroke();
        ctx.closePath();
      }

      tracker(chart);
    },
  };

  // chart config
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  function tracker(chart: Chart<'line', number[], unknown>) {
    const datapoints = chart.data.datasets[0].data;
    const lastValue = datapoints[datapoints.length - 1];
    if (lastValue > 12) {
      setStatus('Danger');
    } else if (lastValue < 4) {
      setStatus('Please Reset System');
    } else {
      setStatus('Success');
    }
  }

  function addValue(value: number) {
    if (!chartRef.current) return;
    const chart = chartRef.current;
    chart.data.datasets[0].data.push(value);
    chart.data.labels?.push('New Value');
    chart.update();
  }

  return (
    <ChartContainer title="Status Chart">
      <div className="h-[400px]">
        <Line
          ref={chartRef}
          data={initialData}
          options={options}
          plugins={[statusChecker]}
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => addValue(20)}
          className="px-4 py-2 rounded-xl bg-red-500 text-white"
        >
          Danger Zone
        </button>
        <button
          onClick={() => addValue(7)}
          className="px-4 py-2 rounded-xl bg-green-500 text-white"
        >
          Success Zone
        </button>
        <button
          onClick={() => addValue(1)}
          className="px-4 py-2 rounded-xl bg-yellow-500 text-black"
        >
          Reset Zone
        </button>
      </div>

      <p className="mt-4 text-lg">
        Status:{' '}
        <span
          className={
            status === 'Danger'
              ? 'text-red-600 font-bold'
              : status === 'Please Reset System'
              ? 'text-yellow-600 font-bold'
              : 'text-black font-bold'
          }
        >
          {status}
        </span>
      </p>
    </ChartContainer>
  );
}
