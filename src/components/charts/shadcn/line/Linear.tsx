import { Card } from 'src/components/ui/card';
import ChartLinelinear from './code/LinearCode';

const ChartLineLinear = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Linear</h4>
          <ChartLinelinear />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineLinear;
