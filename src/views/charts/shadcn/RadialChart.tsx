import ChartRadialSimple from 'src/components/charts/shadcn/radial/Default';
import ChartRadialGrid from 'src/components/charts/shadcn/radial/Grid';
import ChartRadialLabel from 'src/components/charts/shadcn/radial/Label';
import ChartRadialShape from 'src/components/charts/shadcn/radial/Shape';
import ChartRadialStacked from 'src/components/charts/shadcn/radial/Stacked';
import ChartRadialText from 'src/components/charts/shadcn/radial/Text';

import ChartRadialSimpleCode from 'src/components/charts/shadcn/radial/code/DefaultCode.tsx?raw';
import ChartRadialGridCode from 'src/components/charts/shadcn/radial/code/GridCode.tsx?raw';
import ChartRadialLabelCode from 'src/components/charts/shadcn/radial/code/LabelCode.tsx?raw';
import ChartRadialShapeCode from 'src/components/charts/shadcn/radial/code/ShapeCode.tsx?raw';
import ChartRadialStackedCode from 'src/components/charts/shadcn/radial/code/StackedCode.tsx?raw';
import ChartRadialTextCode from 'src/components/charts/shadcn/radial/code/TextCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Radial Chart',
  },
];

const RadialChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Radial Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* Default */}
        <div className="col-span-12">
          <ChartRadialSimple />
          <CodeDialog>{ChartRadialSimpleCode}</CodeDialog>
        </div>
        {/* Label */}
        <div className="col-span-12">
          <ChartRadialLabel />
          <CodeDialog>{ChartRadialLabelCode}</CodeDialog>
        </div>
        {/* Grid */}
        <div className="col-span-12">
          <ChartRadialGrid />
          <CodeDialog>{ChartRadialGridCode}</CodeDialog>
        </div>
        {/* Text */}
        <div className="col-span-12">
          <ChartRadialText />
          <CodeDialog>{ChartRadialTextCode}</CodeDialog>
        </div>
        {/* Shape */}
        <div className="col-span-12">
          <ChartRadialShape />
          <CodeDialog>{ChartRadialShapeCode}</CodeDialog>
        </div>
        {/* Stacked */}
        <div className="col-span-12">
          <ChartRadialStacked />
          <CodeDialog>{ChartRadialStackedCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default RadialChart;
