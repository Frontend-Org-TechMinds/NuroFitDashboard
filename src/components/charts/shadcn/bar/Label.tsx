import { Card } from 'src/components/ui/card';
import ChartBarlabel from './code/LabelCode';

const ChartBarLabel = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Label</h4>
          <ChartBarlabel />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarLabel;
