import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import { InvoiceProvider } from 'src/context/InvoiceContext/index';
import InvoiceDetail from 'src/components/apps/invoice/Invoice-detail/index';
import CardBox from 'src/components/shared/CardBox';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice Details',
  },
];

function InvoiceDetailPage() {
  return (
    <InvoiceProvider>
      <BreadcrumbComp title="Invoice Details" items={BCrumb} />
      <CardBox>
        <InvoiceDetail />
      </CardBox>
    </InvoiceProvider>
  );
}
export default InvoiceDetailPage;
