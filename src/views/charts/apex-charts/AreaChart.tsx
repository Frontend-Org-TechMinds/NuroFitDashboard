import ApexAreaChart from 'src/components/charts/ApexCharts/ApexAreaChart';
import ApexAreaChartCode from 'src/components/charts/ApexCharts/ApexAreaChart.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Area',
  },
];
const AreaChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Area" items={BCrumb} />

      <ApexAreaChart />

      <CodeDialog>{ApexAreaChartCode}</CodeDialog>
    </>
  );
};

export default AreaChart;
