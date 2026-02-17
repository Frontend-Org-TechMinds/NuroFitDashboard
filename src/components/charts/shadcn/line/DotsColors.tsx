import { Card } from 'src/components/ui/card';
import ChartLineDotscolors from './code/DotsColorsCode';

const ChartLineDotsColors = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Dots Colors</h4>
          <ChartLineDotscolors />
        </div>
      </div>
    </Card>
  );
};

export default ChartLineDotsColors;
