import { EcommerceContextProvider } from 'src/context/EcommerceContext';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import ProductCheckout from 'src/components/apps/ecommerce/checkout/ProductCheckout';
import CardBox from 'src/components/shared/CardBox';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Checkout',
  },
];

const Checkout = () => {
  return (
    <>
      <EcommerceContextProvider>
        <BreadcrumbComp title="Checkout" items={BCrumb} />
        <CardBox>
          <ProductCheckout />
        </CardBox>
      </EcommerceContextProvider>
    </>
  );
};

export default Checkout;
