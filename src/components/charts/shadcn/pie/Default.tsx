import { Card } from 'src/components/ui/card';
import ChartPiesimple from './code/DefaultCode';

const ChartPieSimple = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Default</h4>
          <ChartPiesimple />
        </div>
      </div>
    </Card>
  );
};

export default ChartPieSimple;
