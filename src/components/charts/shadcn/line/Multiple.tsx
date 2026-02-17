import { Card } from 'src/components/ui/card';
import ChartLinemultiple from './code/MultipleCode';

const ChartLineMultiple = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Multiple</h4>
          <ChartLinemultiple />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineMultiple;
