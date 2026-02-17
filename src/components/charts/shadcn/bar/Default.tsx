import { Card } from 'src/components/ui/card';
import ChartBardefault from './code/DefaultCode';

const ChartBarDefault = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Default</h4>
          <ChartBardefault />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarDefault;
