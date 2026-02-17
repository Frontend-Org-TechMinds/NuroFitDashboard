import ChartPieLabelCustom from 'src/components/charts/shadcn/pie/CustomLabel';
import ChartPieSimple from 'src/components/charts/shadcn/pie/Default';
import ChartPieDonut from 'src/components/charts/shadcn/pie/Donut';
import ChartPieDonutActive from 'src/components/charts/shadcn/pie/DonutActive';
import ChartPieDonutText from 'src/components/charts/shadcn/pie/DonutWithText';
import ChartPieInteractive from 'src/components/charts/shadcn/pie/Interactive';
import ChartPieLabel from 'src/components/charts/shadcn/pie/Label';
import ChartPieLabelList from 'src/components/charts/shadcn/pie/LabelList';
import ChartPieLegend from 'src/components/charts/shadcn/pie/Legend';
import ChartPieSeparatorNone from 'src/components/charts/shadcn/pie/SeparatorNone';
import ChartPieStacked from 'src/components/charts/shadcn/pie/Stacked';

import ChartPieLabelCustomCode from 'src/components/charts/shadcn/pie/code/CustomLabelCode.tsx?raw';
import ChartPieSimpleCode from 'src/components/charts/shadcn/pie/code/DefaultCode.tsx?raw';
import ChartPieDonutCode from 'src/components/charts/shadcn/pie/code/DonutCode.tsx?raw';
import ChartPieDonutActiveCode from 'src/components/charts/shadcn/pie/code/DonutActiveCode.tsx?raw';
import ChartPieDonutTextCode from 'src/components/charts/shadcn/pie/code/DonutWithTextCode.tsx?raw';
import ChartPieInteractiveCode from 'src/components/charts/shadcn/pie/code/InteractiveCode.tsx?raw';
import ChartPieLabelCode from 'src/components/charts/shadcn/pie/code/LabelCode.tsx?raw';
import ChartPieLabelListCode from 'src/components/charts/shadcn/pie/code/LabelListCode.tsx?raw';
import ChartPieLegendCode from 'src/components/charts/shadcn/pie/code/LegendCode.tsx?raw';
import ChartPieSeparatorNoneCode from 'src/components/charts/shadcn/pie/code/SeparatorNoneCode.tsx?raw';
import ChartPieStackedCode from 'src/components/charts/shadcn/pie/code/StackedCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Pie Chart',
  },
];

const PieChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Pie Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* Default */}
        <div className="col-span-12">
          <ChartPieSimple />
          <CodeDialog>{ChartPieSimpleCode}</CodeDialog>
        </div>
        {/* Separator None */}
        <div className="col-span-12">
          <ChartPieSeparatorNone />
          <CodeDialog>{ChartPieSeparatorNoneCode}</CodeDialog>
        </div>
        {/* Label */}
        <div className="col-span-12">
          <ChartPieLabel />
          <CodeDialog>{ChartPieLabelCode}</CodeDialog>
        </div>
        {/* Custom Label */}
        <div className="col-span-12">
          <ChartPieLabelCustom />
          <CodeDialog>{ChartPieLabelCustomCode}</CodeDialog>
        </div>
        {/* Label List */}
        <div className="col-span-12">
          <ChartPieLabelList />
          <CodeDialog>{ChartPieLabelListCode}</CodeDialog>
        </div>
        {/* Legend */}
        <div className="col-span-12">
          <ChartPieLegend />
          <CodeDialog>{ChartPieLegendCode}</CodeDialog>
        </div>
        {/* Donut */}
        <div className="col-span-12">
          <ChartPieDonut />
          <CodeDialog>{ChartPieDonutCode}</CodeDialog>
        </div>
        {/* Donut Active */}
        <div className="col-span-12">
          <ChartPieDonutActive />
          <CodeDialog>{ChartPieDonutActiveCode}</CodeDialog>
        </div>
        {/* Donut With Text */}
        <div className="col-span-12">
          <ChartPieDonutText />
          <CodeDialog>{ChartPieDonutTextCode}</CodeDialog>
        </div>
        {/* Stacked */}
        <div className="col-span-12">
          <ChartPieStacked />
          <CodeDialog>{ChartPieStackedCode}</CodeDialog>
        </div>
        {/* Interactive */}
        <div className="col-span-12">
          <ChartPieInteractive />
          <CodeDialog>{ChartPieInteractiveCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default PieChart;
