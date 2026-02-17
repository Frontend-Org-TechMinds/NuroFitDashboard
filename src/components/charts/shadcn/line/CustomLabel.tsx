import ChartLineLabelcustom from './code/CustomLabelCode';
import { Card } from 'src/components/ui/card';

const ChartLineLabelCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Custom Label</h4>
          <ChartLineLabelcustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineLabelCustom;
