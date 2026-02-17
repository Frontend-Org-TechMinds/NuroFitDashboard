import { Card } from 'src/components/ui/card';
import ChartAreaicons from './code/IconsCode';

const ChartAreaIcons = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Icons</h4>
          <ChartAreaicons />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaIcons;
