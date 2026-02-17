import ChartLinedefault from './code/DefaultCode';
import { Card } from 'src/components/ui/card';

const ChartLineDefault = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Default</h4>
          <ChartLinedefault />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineDefault;
