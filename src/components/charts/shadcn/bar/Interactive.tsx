import { Card } from 'src/components/ui/card';
import ChartBarinteractive from './code/InteractiveCode';

const ChartBarInteractive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Interactive</h4>
          <ChartBarinteractive />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarInteractive;
