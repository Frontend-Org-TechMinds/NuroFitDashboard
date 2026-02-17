import { Card } from 'src/components/ui/card';
import ChartLinedots from './code/DotsCode';

const ChartLineDots = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Dots</h4>
          <ChartLinedots />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineDots;
