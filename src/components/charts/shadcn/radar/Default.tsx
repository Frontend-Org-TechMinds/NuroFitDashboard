import { Card } from 'src/components/ui/card';
import ChartRadardefault from './code/DefaultCode';

const ChartRadarDefault = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Default</h4>
          <ChartRadardefault />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarDefault;
