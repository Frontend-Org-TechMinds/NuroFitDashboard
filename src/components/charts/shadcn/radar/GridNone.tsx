import { Card } from 'src/components/ui/card';
import ChartRadarGridnone from './code/GridNoneCode';

const ChartRadarGridNone = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Grid None</h4>
          <ChartRadarGridnone />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarGridNone;
