import { Card } from 'src/components/ui/card';
import ChartRadarGridfill from './code/GridFilledCode';

const ChartRadarGridFill = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Grid Filled</h4>
          <ChartRadarGridfill />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarGridFill;
