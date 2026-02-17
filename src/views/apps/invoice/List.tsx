import { InvoiceProvider } from 'src/context/InvoiceContext/index';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import InvoiceList from 'src/components/apps/invoice/Invoice-list/index';
import DetailCard from 'src/components/apps/invoice/Invoice-list/DetailCard';
import CardBox from 'src/components/shared/CardBox';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice List',
  },
];

function List() {
  return (
    <InvoiceProvider>
      <BreadcrumbComp title="Invoice List" items={BCrumb} />
      <DetailCard />
      <CardBox>
        <InvoiceList />
      </CardBox>
    </InvoiceProvider>
  );
}
export default List;
