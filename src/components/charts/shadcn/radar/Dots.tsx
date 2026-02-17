import { Card } from 'src/components/ui/card';
import ChartRadardots from './code/DotsCode';

const ChartRadarDots = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Dots</h4>
          <ChartRadardots />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarDots;
