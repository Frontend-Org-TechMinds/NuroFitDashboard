import { Card } from 'src/components/ui/card';
import ChartPieDonuttext from './code/DonutWithTextCode';

const ChartPieDonutText = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Donut With Text</h4>
          <ChartPieDonuttext />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieDonutText;
