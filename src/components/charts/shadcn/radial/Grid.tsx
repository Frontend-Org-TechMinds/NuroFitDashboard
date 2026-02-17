import { Card } from 'src/components/ui/card';
import ChartRadialgrid from './code/GridCode';

const ChartRadialGrid = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Grid</h4>
          <ChartRadialgrid />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadialGrid;
