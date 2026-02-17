import { Card } from 'src/components/ui/card';
import ChartPiedonut from './code/DonutCode';

const ChartPieDonut = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Donut</h4>
          <ChartPiedonut />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieDonut;
