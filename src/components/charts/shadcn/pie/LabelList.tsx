import { Card } from 'src/components/ui/card';
import ChartPieLabellist from './code/LabelListCode';

const ChartPieLabelList = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Label List</h4>
          <ChartPieLabellist />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieLabelList;
