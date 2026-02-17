import { InvoiceProvider } from 'src/context/InvoiceContext/index';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import EditInvoicePage from 'src/components/apps/invoice/Edit-invoice/index';
import CardBox from 'src/components/shared/CardBox';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Invoice Edit',
  },
];

function EditPage() {
  return (
    <InvoiceProvider>
      <BreadcrumbComp title="Invoice Edit" items={BCrumb} />
      <CardBox>
        <EditInvoicePage />
      </CardBox>
    </InvoiceProvider>
  );
}

export default EditPage;
