import { Card } from 'src/components/ui/card';
import ChartLineDotscustom from './code/CustomDotsCode';

const ChartLineDotsCustom = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Custom Dots</h4>
          <ChartLineDotscustom />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineDotsCustom;
