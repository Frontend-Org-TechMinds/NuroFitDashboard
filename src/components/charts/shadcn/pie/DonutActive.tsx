import { Card } from 'src/components/ui/card';
import ChartPieDonutactive from './code/DonutActiveCode';

const ChartPieDonutActive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Donut active</h4>
          <ChartPieDonutactive />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieDonutActive;
