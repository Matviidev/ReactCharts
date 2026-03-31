import { useEffect, useRef } from 'react';
import {
  Chart,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartEvent,
  type ActiveElement,
  type ChartConfiguration,
  type ChartData,
} from 'chart.js';
import ChartContainer from './UI/ChartContainer';

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DrillChart = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const coordinates = { top: 0, bottom: 0, left: 0, right: 0 };

    const browserData = [
      {
        browser: 'Chrome',
        color: 'rgba(75, 192, 192, 1)',
        users: 150,
        marketshare: 70,
        versionData: [
          { version: 'v5', users: 10 },
          { version: 'v6', users: 20 },
          { version: 'v7', users: 30 },
          { version: 'v8', users: 60 },
          { version: 'v9', users: 20 },
        ],
      },
      {
        browser: 'FireFox',
        color: 'rgba(255, 26, 104, 1)',
        users: 25,
        marketshare: 24,
        versionData: [
          { version: 'V3.1', users: 10 },
          { version: 'v3.2', users: 10 },
          { version: 'v3.3', users: 5 },
        ],
      },
      {
        browser: 'Safari',
        color: 'rgba(54, 162, 235, 1)',
        users: 30,
        marketshare: 26,
        versionData: [
          { version: 'Web 9', users: 10 },
          { version: 'Web 10', users: 10 },
          { version: 'Web 11', users: 10 },
        ],
      },
    ];

    const resetButton = {
      id: 'resetButton',
      beforeDraw(chart: Chart) {
        if (chart.data.datasets[0].label !== 'Browser Data Market Share') {
          const {
            ctx,
            chartArea: { right },
          } = chart;
          ctx.save();

          const text = 'Back';
          const thickBorder = 3;
          const textWidth = ctx.measureText(text).width;
          const padding = 10;
          const paddingright = padding / 2;

          ctx.fillStyle = 'rgba(75, 192, 192, 0.2)';
          ctx.fillRect(
            right - (textWidth + 2 + padding),
            5,
            textWidth + padding,
            20
          );

          ctx.fillStyle = '#666';
          ctx.font = '12px Arial';
          ctx.fillText(text, right - (textWidth + 2 + paddingright), 15);

          ctx.lineWidth = thickBorder;
          ctx.strokeStyle = 'rgba(75, 192, 192, 1)';
          ctx.strokeRect(
            right - (textWidth + 2 + padding),
            5,
            textWidth + padding,
            20
          );

          coordinates.top = 5 - thickBorder;
          coordinates.bottom = 5 + 20 + thickBorder;
          coordinates.left = right - (textWidth + 2 + padding);
          coordinates.right = right;

          ctx.restore();
        }
      },
    };

    const initialData: ChartData<'bar', number[], unknown> = {
      labels: browserData.map((b) => b.browser),
      datasets: [
        {
          label: 'Browser Data Market Share',
          data: browserData.map((b) => b.marketshare),
          backgroundColor: browserData.map((b) => b.color),
          borderColor: browserData.map((b) => b.color),
          borderWidth: 1,
        },
      ],
    };

    const config: ChartConfiguration<'bar', number[], unknown> = {
      type: 'bar' as const,
      data: initialData,
      options: {
        parsing: {
          xAxisKey: 'browser',
          yAxisKey: 'marketshare',
        },
        onHover: (event: ChartEvent, chartElements: ActiveElement[]) => {
          if (
            chartRef.current?.config.data.datasets[0].label ===
            'Browser Data Market Share'
          ) {
            const canvas = event.native?.target as
              | HTMLCanvasElement
              | undefined;
            if (canvas) {
              canvas.style.cursor = chartElements.length
                ? 'pointer'
                : 'default';
            }
          } else {
            const canvas = event.native?.target as
              | HTMLCanvasElement
              | undefined;
            if (canvas) canvas.style.cursor = 'default';
          }
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
      plugins: [resetButton],
    };

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    chartRef.current = new Chart(ctx, config);

    function changeChart(browserIndex: number) {
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      if (myChart.config.options) {
        myChart.config.options.parsing = {
          xAxisKey: 'versionData.version',
          yAxisKey: 'versionData.users',
        };
      }

      const vLabel = browserData[browserIndex].versionData.map(
        (labels) => labels.version
      );
      const vUsers = browserData[browserIndex].versionData.map(
        (labels) => labels.users
      );
      const vColor = browserData[browserIndex].versionData.map(
        () => browserData[browserIndex].color
      );

      myChart.config.data.labels = vLabel;
      myChart.config.data.datasets[0].label = browserData[browserIndex].browser;
      myChart.config.data.datasets[0].data = vUsers;
      myChart.config.data.datasets[0].backgroundColor = vColor;
      myChart.config.data.datasets[0].borderColor = vColor;
      myChart.update();
    }

    function resetChart() {
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      if (myChart.config.options) {
        myChart.config.options.parsing = {
          xAxisKey: 'versionData.version',
          yAxisKey: 'versionData.users',
        };
      }

      const bLabel = browserData.map((b) => b.browser);
      const bMarketshare = browserData.map((b) => b.marketshare);
      const bColor = browserData.map((b) => b.color);

      myChart.config.data.labels = bLabel;
      myChart.config.data.datasets[0].label = 'Browser Data Market Share';
      myChart.config.data.datasets[0].data = bMarketshare;
      myChart.config.data.datasets[0].backgroundColor = bColor;
      myChart.config.data.datasets[0].borderColor = bColor;
      myChart.update();
    }

    function clickHandler(click: MouseEvent) {
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      if (
        myChart.config.data.datasets[0].label === 'Browser Data Market Share'
      ) {
        const bar = myChart.getElementsAtEventForMode(
          click,
          'nearest',
          { intersect: true },
          true
        );
        if (bar[0]) {
          changeChart(bar[0].index);
        }
      }
    }

    function mousemoveHandler(event: MouseEvent) {
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      const canvas = event.target as HTMLCanvasElement;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (
        myChart.config.data.datasets[0].label !== 'Browser Data Market Share'
      ) {
        if (
          x > coordinates.left &&
          x < coordinates.right &&
          y > coordinates.top &&
          y < coordinates.bottom
        ) {
          (canvasRef.current as HTMLCanvasElement).style.cursor = 'pointer';
        } else {
          (canvasRef.current as HTMLCanvasElement).style.cursor = 'default';
        }
      }
    }

    function clickButtonHandler(event: MouseEvent) {
      const canvas = event.target as HTMLCanvasElement;
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (
        myChart.config.data.datasets[0].label !== 'Browser Data Market Share'
      ) {
        if (
          x > coordinates.left &&
          x < coordinates.right &&
          y > coordinates.top &&
          y < coordinates.bottom
        ) {
          resetChart();
        }
      }
    }

    const canvasEl = canvasRef.current;
    canvasEl?.addEventListener('click', clickHandler);
    canvasEl?.addEventListener('mousemove', mousemoveHandler);
    canvasEl?.addEventListener('click', clickButtonHandler);

    return () => {
      if (!chartRef.current) return;
      const myChart = chartRef.current;

      myChart.destroy();
      canvasEl?.removeEventListener('click', clickHandler);
      canvasEl?.removeEventListener('mousemove', mousemoveHandler);
      canvasEl?.removeEventListener('click', clickButtonHandler);
    };
  }, []);

  return (
    <ChartContainer title="Drill Chart">
      <canvas ref={canvasRef} />
    </ChartContainer>
  );
};

export default DrillChart;
