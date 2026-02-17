import { Card } from 'src/components/ui/card';
import ChartRadarLabelcustom from './code/CustomLabelCode';

const ChartRadarLabelCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Custom Label</h4>
          <ChartRadarLabelcustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadarLabelCustom;
