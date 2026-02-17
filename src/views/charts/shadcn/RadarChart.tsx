import ChartRadarLabelCustom from 'src/components/charts/shadcn/radar/CustomLabel';
import ChartRadarDefault from 'src/components/charts/shadcn/radar/Default';
import ChartRadarDots from 'src/components/charts/shadcn/radar/Dots';
import ChartRadarGridCircle from 'src/components/charts/shadcn/radar/GridCircle';
import ChartRadarGridCircleFill from 'src/components/charts/shadcn/radar/GridCircleFilled';
import ChartRadarGridCircleNoLines from 'src/components/charts/shadcn/radar/GridCircleNoLines';
import ChartRadarGridCustom from 'src/components/charts/shadcn/radar/GridCustom';
import ChartRadarGridFill from 'src/components/charts/shadcn/radar/GridFilled';
import ChartRadarGridNone from 'src/components/charts/shadcn/radar/GridNone';
import ChartRadarLegend from 'src/components/charts/shadcn/radar/Legend';
import ChartRadarLinesOnly from 'src/components/charts/shadcn/radar/LinesOnly';
import ChartRadarMultiple from 'src/components/charts/shadcn/radar/Multiple';

import ChartRadarLabelCustomCode from 'src/components/charts/shadcn/radar/code/CustomLabelCode.tsx?raw';
import ChartRadarDefaultCode from 'src/components/charts/shadcn/radar/code/DefaultCode.tsx?raw';
import ChartRadarDotsCode from 'src/components/charts/shadcn/radar/code/DotsCode.tsx?raw';
import ChartRadarGridCircleCode from 'src/components/charts/shadcn/radar/code/GridCircleCode.tsx?raw';
import ChartRadarGridCircleFillCode from 'src/components/charts/shadcn/radar/code/GridCircleFilledCode.tsx?raw';
import ChartRadarGridCircleNoLinesCode from 'src/components/charts/shadcn/radar/code/GridCircleNoLinesCode.tsx?raw';
import ChartRadarGridCustomCode from 'src/components/charts/shadcn/radar/code/GridCustomCode.tsx?raw';
import ChartRadarGridFillCode from 'src/components/charts/shadcn/radar/code/GridFilledCode.tsx?raw';
import ChartRadarGridNoneCode from 'src/components/charts/shadcn/radar/code/GridNoneCode.tsx?raw';
import ChartRadarLegendCode from 'src/components/charts/shadcn/radar/code/LegendCode.tsx?raw';
import ChartRadarLinesOnlyCode from 'src/components/charts/shadcn/radar/code/LinesOnlyCode.tsx?raw';
import ChartRadarMultipleCode from 'src/components/charts/shadcn/radar/code/MultipleCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Shadcn Radar Chart',
  },
];

const RadarChart = () => {
  return (
    <>
      <BreadcrumbComp title="Shadcn Radar Chart" items={BCrumb} />
      <div className="grid grid-cols-12 gap-5 sm:gap-7">
        {/* Default */}
        <div className="col-span-12">
          <ChartRadarDefault />
          <CodeDialog>{ChartRadarDefaultCode}</CodeDialog>
        </div>
        {/* Dots */}
        <div className="col-span-12">
          <ChartRadarDots />
          <CodeDialog>{ChartRadarDotsCode}</CodeDialog>
        </div>
        {/* Lines Only */}
        <div className="col-span-12">
          <ChartRadarLinesOnly />
          <CodeDialog>{ChartRadarLinesOnlyCode}</CodeDialog>
        </div>
        {/* Custom Label */}
        <div className="col-span-12">
          <ChartRadarLabelCustom />
          <CodeDialog>{ChartRadarLabelCustomCode}</CodeDialog>
        </div>
        {/* Grid Custom */}
        <div className="col-span-12">
          <ChartRadarGridCustom />
          <CodeDialog>{ChartRadarGridCustomCode}</CodeDialog>
        </div>
        {/* Grid None */}
        <div className="col-span-12">
          <ChartRadarGridNone />
          <CodeDialog>{ChartRadarGridNoneCode}</CodeDialog>
        </div>
        {/* Grid Circle */}
        <div className="col-span-12">
          <ChartRadarGridCircle />
          <CodeDialog>{ChartRadarGridCircleCode}</CodeDialog>
        </div>
        {/* Grid Circle - No lines */}
        <div className="col-span-12">
          <ChartRadarGridCircleNoLines />
          <CodeDialog>{ChartRadarGridCircleNoLinesCode}</CodeDialog>
        </div>
        {/* Grid Circle Filled */}
        <div className="col-span-12">
          <ChartRadarGridCircleFill />
          <CodeDialog>{ChartRadarGridCircleFillCode}</CodeDialog>
        </div>
        {/* Grid Filled */}
        <div className="col-span-12">
          <ChartRadarGridFill />
          <CodeDialog>{ChartRadarGridFillCode}</CodeDialog>
        </div>
        {/* Multiple */}
        <div className="col-span-12">
          <ChartRadarMultiple />
          <CodeDialog>{ChartRadarMultipleCode}</CodeDialog>
        </div>
        {/* Legend */}
        <div className="col-span-12">
          <ChartRadarLegend />
          <CodeDialog>{ChartRadarLegendCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default RadarChart;
