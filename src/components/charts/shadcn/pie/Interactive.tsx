import { Card } from 'src/components/ui/card';
import ChartPieinteractive from './code/InteractiveCode';

const ChartPieInteractive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Interactive</h4>
          <ChartPieinteractive />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieInteractive;
