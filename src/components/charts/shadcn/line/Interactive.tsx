import { Card } from 'src/components/ui/card';
import ChartLineinteractive from './code/InteractiveCode';

const ChartLineInteractive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Interactive</h4>
          <ChartLineinteractive />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineInteractive;
