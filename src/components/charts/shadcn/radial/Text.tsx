import { Card } from 'src/components/ui/card';
import ChartRadialtext from './code/TextCode';

const ChartRadialText = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Text</h4>
          <ChartRadialtext />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadialText;
