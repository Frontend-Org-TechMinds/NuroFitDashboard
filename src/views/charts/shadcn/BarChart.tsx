import ChartBarActive from 'src/components/charts/shadcn/bar/Active';
import ChartBarLabelCustom from 'src/components/charts/shadcn/bar/CustomLabel';
import ChartBarDefault from 'src/components/charts/shadcn/bar/Default';
import ChartBarHorizontal from 'src/components/charts/shadcn/bar/Horizontal';
import ChartBarInteractive from 'src/components/charts/shadcn/bar/Interactive';
import ChartBarLabel from 'src/components/charts/shadcn/bar/Label';
import ChartBarMixed from 'src/components/charts/shadcn/bar/Mixed';
import ChartBarMultiple from 'src/components/charts/shadcn/bar/Multiple';
import ChartBarNegative from 'src/components/charts/shadcn/bar/Negative';
import ChartBarStacked from 'src/components/charts/shadcn/bar/StackedLegend';

import ChartBarActiveCode from 'src/components/charts/shadcn/bar/code/ActiveCode.tsx?raw';
import ChartBarLabelCustomCode from 'src/components/charts/shadcn/bar/code/CustomLabelCode.tsx?raw';
import ChartBarDefaultCode from 'src/components/charts/shadcn/bar/code/DefaultCode.tsx?raw';
import ChartBarHorizontalCode from 'src/components/charts/shadcn/bar/code/HorizontalCode.tsx?raw';
import ChartBarInteractiveCode from 'src/components/charts/shadcn/bar/code/InteractiveCode.tsx?raw';
import ChartBarLabelCode from 'src/components/charts/shadcn/bar/code/LabelCode.tsx?raw';
import ChartBarMixedCode from 'src/components/charts/shadcn/bar/code/MixedCode.tsx?raw';
import ChartBarMultipleCode from 'src/components/charts/shadcn/bar/code/MultipleCode.tsx?raw';
import ChartBarNegativeCode from 'src/components/charts/shadcn/bar/code/NegativeCode.tsx?raw';
import ChartBarStackedCode from 'src/components/charts/shadcn/bar/code/StackedLegendCode.tsx?raw';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Bar Chart',
  },
];

const BarChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Bar Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* Default */}
        <div className="col-span-12">
          <ChartBarDefault />
          <CodeDialog>{ChartBarDefaultCode}</CodeDialog>
        </div>
        {/* Horizontal */}
        <div className="col-span-12">
          <ChartBarHorizontal />
          <CodeDialog>{ChartBarHorizontalCode}</CodeDialog>
        </div>
        {/* Multiple */}
        <div className="col-span-12">
          <ChartBarMultiple />
          <CodeDialog>{ChartBarMultipleCode}</CodeDialog>
        </div>
        {/* Stacked */}
        <div className="col-span-12">
          <ChartBarStacked />
          <CodeDialog>{ChartBarStackedCode}</CodeDialog>
        </div>
        {/* Label */}
        <div className="col-span-12">
          <ChartBarLabel />
          <CodeDialog>{ChartBarLabelCode}</CodeDialog>
        </div>
        {/* Custom Label */}
        <div className="col-span-12">
          <ChartBarLabelCustom />
          <CodeDialog>{ChartBarLabelCustomCode}</CodeDialog>
        </div>
        {/* Mixed */}
        <div className="col-span-12">
          <ChartBarMixed />
          <CodeDialog>{ChartBarMixedCode}</CodeDialog>
        </div>
        {/* Active */}
        <div className="col-span-12">
          <ChartBarActive />
          <CodeDialog>{ChartBarActiveCode}</CodeDialog>
        </div>
        {/* Negative */}
        <div className="col-span-12">
          <ChartBarNegative />
          <CodeDialog>{ChartBarNegativeCode}</CodeDialog>
        </div>
        {/* Interactive */}
        <div className="col-span-12">
          <ChartBarInteractive />
          <CodeDialog>{ChartBarInteractiveCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default BarChart;
