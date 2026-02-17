import { Card } from 'src/components/ui/card';
import ChartBarhorizontal from './code/HorizontalCode';

const ChartBarHorizontal = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Horizontal</h4>
          <ChartBarhorizontal />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarHorizontal;
