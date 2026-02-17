import { Card } from 'src/components/ui/card';
import ChartAreainteractive from './code/InteractiveCode';

const ChartAreaInteractive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Interactive</h4>
          <ChartAreainteractive />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaInteractive;
