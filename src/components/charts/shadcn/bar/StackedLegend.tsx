import { Card } from 'src/components/ui/card';
import ChartBarstacked from './code/StackedLegendCode';

const ChartBarStacked = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Stacked + Legend</h4>
          <ChartBarstacked />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarStacked;
