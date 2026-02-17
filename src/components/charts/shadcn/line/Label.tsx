import { Card } from 'src/components/ui/card';
import ChartLinelabel from './code/LabelCode';

const ChartLineLabel = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Label</h4>
          <ChartLinelabel />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineLabel;
