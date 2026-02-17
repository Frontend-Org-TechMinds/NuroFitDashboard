import ApexRadialChart from 'src/components/charts/ApexCharts/ApexRadialBarChart';
import ApexRadialChartCode from 'src/components/charts/ApexCharts/ApexRadialBarChart.tsx?raw';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Radialbar',
  },
];

const RadialChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Radialbar" items={BCrumb} />
      <ApexRadialChart />
      <CodeDialog>{ApexRadialChartCode}</CodeDialog>
    </>
  );
};

export default RadialChart;
