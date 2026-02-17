import { Card } from 'src/components/ui/card';
import ChartPiestacked from './code/StackedCode';

const ChartPieStacked = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Stacked</h4>
          <ChartPiestacked />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieStacked;
