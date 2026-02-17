import { Card } from 'src/components/ui/card';
import ChartAreastacked from './code/StackedCode';

const ChartAreaStacked = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Stacked</h4>
          <ChartAreastacked />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaStacked;
