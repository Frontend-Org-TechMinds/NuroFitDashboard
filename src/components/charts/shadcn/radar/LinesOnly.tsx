import { Card } from 'src/components/ui/card';
import ChartRadarLinesonly from './code/LinesOnlyCode';

const ChartRadarLinesOnly = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Lines Only</h4>
          <ChartRadarLinesonly />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarLinesOnly;
