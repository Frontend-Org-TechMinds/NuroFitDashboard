import ApexLineChart from 'src/components/charts/ApexCharts/ApexLineChart';
import ApexLineChartCode from 'src/components/charts/ApexCharts/ApexLineChart.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Chart Apex Line',
  },
];

const LineChart = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Line" items={BCrumb} />
      <ApexLineChart />
      <CodeDialog>{ApexLineChartCode}</CodeDialog>
    </>
  );
};

export default LineChart;
