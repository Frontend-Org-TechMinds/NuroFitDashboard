import { Card } from 'src/components/ui/card';
import ChartRadialstacked from './code/StackedCode';

const ChartRadialStacked = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Stacked</h4>
          <ChartRadialstacked />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadialStacked;
