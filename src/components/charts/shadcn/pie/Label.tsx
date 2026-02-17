import { Card } from 'src/components/ui/card';
import ChartPielabel from './code/LabelCode';

const ChartPieLabel = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Label</h4>
          <ChartPielabel />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieLabel;
