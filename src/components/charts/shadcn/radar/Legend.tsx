import { Card } from 'src/components/ui/card';
import ChartRadarlegend from './code/LegendCode';

const ChartRadarLegend = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Legend</h4>
          <ChartRadarlegend />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarLegend;
