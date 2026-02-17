import { Card } from 'src/components/ui/card';
import ChartRadialshape from './code/ShapeCode';

const ChartRadialShape = () => {
  return (
    <Card className="p-0">
      <div>
        <div className="p-6">
          <h4 className="text-lg font-semibold mb-4">Shape</h4>
          <ChartRadialshape />
        </div>
      </div>
    </Card>
  );
};

export default ChartRadialShape;
