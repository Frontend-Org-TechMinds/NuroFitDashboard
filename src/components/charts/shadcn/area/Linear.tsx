import { Card } from 'src/components/ui/card';
import ChartArealinear from './code/LinearCode';

const ChartAreaLinear = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Linear</h4>
          <ChartArealinear />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaLinear;
