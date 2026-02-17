import { InvoiceProvider } from 'src/context/InvoiceContext';
import CreateInvoice from './create';
import { Card } from 'src/components/ui/card';

function CreateInvoiceApp() {
  return (
    <InvoiceProvider>
      <Card>
        <CreateInvoice />
      </Card>
    </InvoiceProvider>
  );
}
export default CreateInvoiceApp;
