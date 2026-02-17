import { Card } from 'src/components/ui/card';
import ChartBaractive from './code/ActiveCode';

const ChartBarActive = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Active</h4>
          <ChartBaractive />
        </div>
      </div>
    </Card>
  );
};

export default ChartBarActive;
