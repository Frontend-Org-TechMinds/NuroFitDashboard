import ChartAreaAxes from 'src/components/charts/shadcn/area/Axes';
import ChartAreaDefault from 'src/components/charts/shadcn/area/Default';
import ChartAreaGradient from 'src/components/charts/shadcn/area/Gradient';
import ChartAreaIcons from 'src/components/charts/shadcn/area/Icons';
import ChartAreaInteractive from 'src/components/charts/shadcn/area/Interactive';
import ChartAreaLegend from 'src/components/charts/shadcn/area/Legend';
import ChartAreaLinear from 'src/components/charts/shadcn/area/Linear';
import ChartAreaStacked from 'src/components/charts/shadcn/area/Stacked';
import ChartAreaStackedExpand from 'src/components/charts/shadcn/area/StackedExpanded';
import ChartAreaStep from 'src/components/charts/shadcn/area/Step';

import ChartAreaAxesCode from 'src/components/charts/shadcn/area/code/AxesCode.tsx?raw';
import ChartAreaDefaultCode from 'src/components/charts/shadcn/area/code/DefaultCode.tsx?raw';
import ChartAreaGradientCode from 'src/components/charts/shadcn/area/code/GradientCode.tsx?raw';
import ChartAreaIconsCode from 'src/components/charts/shadcn/area/code/IconsCode.tsx?raw';
import ChartAreaInteractiveCode from 'src/components/charts/shadcn/area/code/InteractiveCode.tsx?raw';
import ChartAreaLegendCode from 'src/components/charts/shadcn/area/code/LegendCode.tsx?raw';
import ChartAreaLinearCode from 'src/components/charts/shadcn/area/code/LinearCode.tsx?raw';
import ChartAreaStackedCode from 'src/components/charts/shadcn/area/code/StackedCode.tsx?raw';
import ChartAreaStackedExpandCode from 'src/components/charts/shadcn/area/code/StackedExpandedCode.tsx?raw';
import ChartAreaStepCode from 'src/components/charts/shadcn/area/code/StepCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Area Chart',
  },
];

const AreaChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Area Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* default */}
        <div className="col-span-12">
          <ChartAreaDefault />
          <CodeDialog>{ChartAreaDefaultCode}</CodeDialog>
        </div>
        {/* Linear */}
        <div className="col-span-12">
          <ChartAreaLinear />
          <CodeDialog>{ChartAreaLinearCode}</CodeDialog>
        </div>
        {/* Step */}
        <div className="col-span-12">
          <ChartAreaStep />
          <CodeDialog>{ChartAreaStepCode}</CodeDialog>
        </div>
        {/* Legend */}
        <div className="col-span-12">
          <ChartAreaLegend />
          <CodeDialog>{ChartAreaLegendCode}</CodeDialog>
        </div>
        {/* Stacked */}
        <div className="col-span-12">
          <ChartAreaStacked />
          <CodeDialog>{ChartAreaStackedCode}</CodeDialog>
        </div>
        {/* Stacked expanded */}
        <div className="col-span-12">
          <ChartAreaStackedExpand />
          <CodeDialog>{ChartAreaStackedExpandCode}</CodeDialog>
        </div>
        {/* Icons */}
        <div className="col-span-12">
          <ChartAreaIcons />
          <CodeDialog>{ChartAreaIconsCode}</CodeDialog>
        </div>
        {/* Gradient */}
        <div className="col-span-12">
          <ChartAreaGradient />
          <CodeDialog>{ChartAreaGradientCode}</CodeDialog>
        </div>
        {/* Axes */}
        <div className="col-span-12">
          <ChartAreaAxes />
          <CodeDialog>{ChartAreaAxesCode}</CodeDialog>
        </div>
        {/* Interactive */}
        <div className="col-span-12">
          <ChartAreaInteractive />
          <CodeDialog>{ChartAreaInteractiveCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default AreaChart;
