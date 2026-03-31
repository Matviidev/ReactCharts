import BarGrowthChart from './components/BarGrowthChart';
import ChartCard from './components/ChartCard';
import DoughnutChart from './components/DoughnutChart';
import DrillChart from './components/DrillChart';
import NoDataChart from './components/NoDataChart';
import ProgressBarChart from './components/ProgressBarChart';
import RadialBarChart from './components/RadialBarChart';
import StatusChart from './components/StatusChart';
import TrackbarChart from './components/TrackBarChart';
import WaterfallChart from './components/WaterfallChart';

function App() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        padding: '20px',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <ProgressBarChart />
      <BarGrowthChart />
      <DoughnutChart />
      <DrillChart />
      <NoDataChart />
      <RadialBarChart />
      <StatusChart />
      <WaterfallChart />
      <TrackbarChart />
      <ChartCard
        title="My Bar Chart"
        labels={['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange']}
        datasetLabel="# of Votes"
        data={[12, 19, 3, 5, 2, 3]}
      />
    </div>
  );
}

export default App;
