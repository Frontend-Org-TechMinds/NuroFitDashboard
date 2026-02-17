import { Card } from 'src/components/ui/card';
import ChartRadiallabel from './code/LabelCode';

const ChartRadialLabel = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Label</h4>
          <ChartRadiallabel />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadialLabel;
