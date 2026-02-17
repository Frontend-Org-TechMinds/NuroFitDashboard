import { Card } from 'src/components/ui/card';
import ChartAreaStackedexpand from './code/StackedExpandedCode';

const ChartAreaStackedExpand = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Stacked Expanded</h4>
          <ChartAreaStackedexpand />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaStackedExpand;
