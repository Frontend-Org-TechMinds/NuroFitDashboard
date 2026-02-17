import ChartLineDotsCustom from 'src/components/charts/shadcn/line/CustomDots';
import ChartLineLabelCustom from 'src/components/charts/shadcn/line/CustomLabel';
import ChartLineDefault from 'src/components/charts/shadcn/line/Default';
import ChartLineDots from 'src/components/charts/shadcn/line/Dots';
import ChartLineDotsColors from 'src/components/charts/shadcn/line/DotsColors';
import ChartLineInteractive from 'src/components/charts/shadcn/line/Interactive';
import ChartLineLabel from 'src/components/charts/shadcn/line/Label';
import ChartLineLinear from 'src/components/charts/shadcn/line/Linear';
import ChartLineMultiple from 'src/components/charts/shadcn/line/Multiple';
import ChartLineStep from 'src/components/charts/shadcn/line/Step';

import ChartLineDotsCustomCode from 'src/components/charts/shadcn/line/code/CustomDotsCode.tsx?raw';
import ChartLineLabelCustomCode from 'src/components/charts/shadcn/line/code/CustomLabelCode.tsx?raw';
import ChartLineDefaultCode from 'src/components/charts/shadcn/line/code/DefaultCode.tsx?raw';
import ChartLineDotsCode from 'src/components/charts/shadcn/line/code/DotsCode.tsx?raw';
import ChartLineDotsColorsCode from 'src/components/charts/shadcn/line/code/DotsColorsCode.tsx?raw';
import ChartLineInteractiveCode from 'src/components/charts/shadcn/line/code/InteractiveCode.tsx?raw';
import ChartLineLabelCode from 'src/components/charts/shadcn/line/code/LabelCode.tsx?raw';
import ChartLineLinearCode from 'src/components/charts/shadcn/line/code/LinearCode.tsx?raw';
import ChartLineMultipleCode from 'src/components/charts/shadcn/line/code/MultipleCode.tsx?raw';
import ChartLineStepCode from 'src/components/charts/shadcn/line/code/StepCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Line Chart',
  },
];

const LineChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Line Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* Default */}
        <div className="col-span-12">
          <ChartLineDefault />
          <CodeDialog>{ChartLineDefaultCode}</CodeDialog>
        </div>
        {/* Linear */}
        <div className="col-span-12">
          <ChartLineLinear />
          <CodeDialog>{ChartLineLinearCode}</CodeDialog>
        </div>
        {/* Step */}
        <div className="col-span-12">
          <ChartLineStep />
          <CodeDialog>{ChartLineStepCode}</CodeDialog>
        </div>
        {/* Multiple */}
        <div className="col-span-12">
          <ChartLineMultiple />
          <CodeDialog>{ChartLineMultipleCode}</CodeDialog>
        </div>
        {/* Dots */}
        <div className="col-span-12">
          <ChartLineDots />
          <CodeDialog>{ChartLineDotsCode}</CodeDialog>
        </div>
        {/* Custom Dots */}
        <div className="col-span-12">
          <ChartLineDotsCustom />
          <CodeDialog>{ChartLineDotsCustomCode}</CodeDialog>
        </div>
        {/* Dots Colors */}
        <div className="col-span-12">
          <ChartLineDotsColors />
          <CodeDialog>{ChartLineDotsColorsCode}</CodeDialog>
        </div>
        {/* Label */}
        <div className="col-span-12">
          <ChartLineLabel />
          <CodeDialog>{ChartLineLabelCode}</CodeDialog>
        </div>
        {/* Custom Label */}
        <div className="col-span-12">
          <ChartLineLabelCustom />
          <CodeDialog>{ChartLineLabelCustomCode}</CodeDialog>
        </div>
        {/* Interactive */}
        <div className="col-span-12">
          <ChartLineInteractive />
          <CodeDialog>{ChartLineInteractiveCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default LineChart;
