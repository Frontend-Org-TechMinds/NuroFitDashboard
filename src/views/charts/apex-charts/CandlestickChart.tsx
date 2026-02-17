import ApexCandleStick from 'src/components/charts/ApexCharts/ApexCandleSticks';
import ApexCandleStickCode from 'src/components/charts/ApexCharts/ApexCandleSticks.tsx?raw';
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

const CandleStick = () => {
  return (
    <>
      <BreadcrumbComp title="Chart Apex Candlestick" items={BCrumb} />
      <ApexCandleStick />
      <CodeDialog>{ApexCandleStickCode}</CodeDialog>
    </>
  );
};

export default CandleStick;
