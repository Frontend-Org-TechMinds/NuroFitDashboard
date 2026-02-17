import { Card } from 'src/components/ui/card';
import ChartAreastep from './code/StepCode';

const ChartAreaStep = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Step</h4>
          <ChartAreastep />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaStep;
