import ApexColumnChart from 'src/components/charts/ApexCharts/ApexColumnChart';
import ApexColumnChartCode from 'src/components/charts/ApexCharts/ApexColumnChart.tsx?raw';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Column',
  },
];

const ColumnChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Column" items={BCrumb} />
      <ApexColumnChart />
      <CodeDialog>{ApexColumnChartCode}</CodeDialog>
    </>
  );
};

export default ColumnChart;
