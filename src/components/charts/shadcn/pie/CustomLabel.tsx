import { Card } from 'src/components/ui/card';
import ChartPieLabelcustom from './code/CustomLabelCode';

const ChartPieLabelCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Custom Label</h4>
          <ChartPieLabelcustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieLabelCustom;
