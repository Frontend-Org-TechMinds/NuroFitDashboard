import ApexDoughnutChart from 'src/components/charts/ApexCharts/ApexDoughnutChart';
import ApexDoughnutChartCode from 'src/components/charts/ApexCharts/ApexDoughnutChart.tsx?raw';

import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Doughtnut',
  },
];

const DoughnutChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Doughtnut" items={BCrumb} />
      <ApexDoughnutChart />
      <CodeDialog>{ApexDoughnutChartCode}</CodeDialog>
    </>
  );
};

export default DoughnutChart;
