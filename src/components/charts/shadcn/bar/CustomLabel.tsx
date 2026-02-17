import { Card } from 'src/components/ui/card';
import ChartBarLabelcustom from './code/CustomLabelCode';

const ChartBarLabelCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Custom Label</h4>
          <ChartBarLabelcustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarLabelCustom;
