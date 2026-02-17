import { Card } from 'src/components/ui/card';
import ChartBarmultiple from './code/MultipleCode';

const ChartBarMultiple = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Multiple</h4>
          <ChartBarmultiple />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarMultiple;
