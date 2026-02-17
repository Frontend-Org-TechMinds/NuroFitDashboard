import { EcommerceContextProvider } from 'src/context/EcommerceContext';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import ProductCarousel from 'src/components/apps/ecommerce/productDetail/ProductCarousel';
import ProductDesc from 'src/components/apps/ecommerce/productDetail/ProductDesc';
import ProductDetail from 'src/components/apps/ecommerce/productDetail';
import ProductRelated from 'src/components/apps/ecommerce/productDetail/ProductRelated';
import CardBox from 'src/components/shared/CardBox';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Shop Detail',
  },
];

const EcommerceDetail = () => {
  return (
    <>
      <EcommerceContextProvider>
        <BreadcrumbComp title="Shop Detail" items={BCrumb} />
        {/* Slider and Details of Products */}
        <CardBox>
          <div className="grid grid-cols-12 gap-6">
            <div className="lg:col-span-6 col-span-12">
              <ProductCarousel />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <ProductDetail />
            </div>
          </div>
        </CardBox>
        {/* Description Tabs Products */}
        <CardBox className="mt-[30px] pt-2">
          <ProductDesc />
        </CardBox>
        {/* Related Products */}
        <ProductRelated />
      </EcommerceContextProvider>
    </>
  );
};

export default EcommerceDetail;
