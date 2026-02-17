import ApexGradientChart from 'src/components/charts/ApexCharts/ApexGradientChart';
import ApexGradientChartCode from 'src/components/charts/ApexCharts/ApexGradientChart.tsx?raw';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Gradient',
  },
];

const GradientChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Gradient" items={BCrumb} />
      <ApexGradientChart />
      <CodeDialog>{ApexGradientChartCode}</CodeDialog>
    </>
  );
};

export default GradientChart;
