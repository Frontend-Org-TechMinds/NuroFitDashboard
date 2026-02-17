import { Card } from 'src/components/ui/card';
import ChartRadarGridcustom from './code/GridCustomCode';

const ChartRadarGridCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Grid Custom</h4>
          <ChartRadarGridcustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarGridCustom;
