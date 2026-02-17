import { Card } from 'src/components/ui/card';
import ChartArealegend from './code/LegendCode';

const ChartAreaLegend = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Legend</h4>
          <ChartArealegend />
        </div>
      </div>
    </Card>
  );
};

export default ChartAreaLegend;
