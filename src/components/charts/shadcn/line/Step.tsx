import { Card } from 'src/components/ui/card';
import ChartLinestep from './code/StepCode';

const ChartLineStep = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Step</h4>
          <ChartLinestep />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineStep;
