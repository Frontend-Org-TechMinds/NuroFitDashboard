import { Card } from 'src/components/ui/card';
import ChartBarnegative from './code/NegativeCode';

const ChartBarNegative = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Negative</h4>
          <ChartBarnegative />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarNegative;
