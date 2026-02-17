import { Card } from 'src/components/ui/card';
import ChartRadarGridCircleNolines from './code/GridCircleNoLinesCode';

const ChartRadarGridCircleNoLines = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Grid Circle - No lines</h4>
          <ChartRadarGridCircleNolines />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarGridCircleNoLines;
