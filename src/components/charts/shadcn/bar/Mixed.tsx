import { Card } from 'src/components/ui/card';
import ChartBarmixed from './code/MixedCode';

const ChartBarMixed = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Mixed</h4>
          <ChartBarmixed />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarMixed;
