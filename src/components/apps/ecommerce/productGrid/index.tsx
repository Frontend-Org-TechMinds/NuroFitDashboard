import { useState } from 'react';
import ProductFilter from 'src/components/apps/ecommerce/productGrid/ProductFilter';
import ProductList from 'src/components/apps/ecommerce/productGrid/ProductList';
import { Sheet, SheetContent } from 'src/components/ui/sheet';
import CardBox from 'src/components/shared/CardBox';
import { EcommerceContextProvider } from 'src/context/EcommerceContext';

const EcommerceShop = () => {
  const [isOpenShop, setIsOpenShop] = useState(false);

  return (
    <>
      <EcommerceContextProvider>
        <CardBox className="p-0">
          {/* ------------------------------------------- */}
          {/* Left part */}
          {/* ------------------------------------------- */}
          <div className="flex">
            <div className="lg:relative lg:block hidden max-w-[250px] w-full">
              <ProductFilter />
            </div>

            {/* Mobile Filter using Sheet/Drawer */}
            <Sheet open={isOpenShop} onOpenChange={setIsOpenShop}>
              <SheetContent side="left" className="w-[250px] p-0 lg:hidden">
                <ProductFilter />
              </SheetContent>
            </Sheet>
            {/* ------------------------------------------- */}
            {/* Right part */}
            {/* ------------------------------------------- */}
            <div className="p-6 w-full">
              <ProductList openShopFilter={setIsOpenShop} />
            </div>
          </div>
        </CardBox>
      </EcommerceContextProvider>
    </>
  );
};

export default EcommerceShop;
