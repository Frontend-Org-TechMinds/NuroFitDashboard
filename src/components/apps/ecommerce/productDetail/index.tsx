import { useContext, useState } from 'react';
import { Link, useParams } from 'react-router';
import { EcommerceContext } from 'src/context/EcommerceContext';
import { ProductType } from 'src/types/apps/eCommerce';
import { Button } from 'src/components/ui/button';
import { Badge } from 'src/components/ui/badge';
import { MdCheck } from 'react-icons/md';
import RatingStars from 'src/components/shared/RatingStars';

const ProductDetail = () => {
  const { products, addToCart } = useContext(EcommerceContext);
  const { id } = useParams<{ id: string }>();

  // Find product by id
  const product: ProductType | undefined = products.find(
    (prod) => prod.id === parseInt(id as string),
  );

  // States for color selection and quantity
  const [scolor, setScolor] = useState<string>(product ? product.colors[0] : '');
  const [count, setCount] = useState<number>(1);

  // Handle color selection
  const setColor = (color: string) => {
    setScolor(color);
  };

  // Handle quantity change
  const handleQuantityChange = (increment: boolean) => {
    if (increment) {
      setCount(count + 1);
    } else {
      setCount(count > 1 ? count - 1 : 1);
    }
  };

  // Handle adding to cart
  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, qty: count });
    }
  };

  return (
    <>
      {/* Category */}
      {product ? (
        <>
          <div className="flex gap-2 items-center">
            <Badge variant={product.stock ? 'default' : 'destructive'}>
              {product.stock == true ? 'In Stock' : ' Out Of Stock'}
            </Badge>
            <span className="text-xs text-ld"> {product.category}</span>
          </div>
          <h4 className="text-xl my-2">{product.title}</h4>
          <p className="text-sm text-ld">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum
            felis.
          </p>
          {/* Price */}
          <h5 className="text-xl flex gap-2 items-center my-3">
            <span className=" text-lg text-ld line-through font-semibold">
              ${product.salesPrice}
            </span>
            ${product.price}
          </h5>
          {/* Rattings */}
          <div className="flex items-center gap-2">
            <RatingStars rating={4} />
            <span className="text-sm text-ld font-medium">(236 reviews)</span>
          </div>
          <hr className="h-px border-0 bg-gray-200 dark:bg-gray-700 my-6" />
          {/* Colors */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-base text-ld font-semibold">Colors:</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color, index) => (
                <div
                  key={index}
                  className={`h-6 w-6 rounded-full cursor-pointer flex items-center justify-center ${scolor === color ? `bg-${color}` : ''
                    }`}
                  onClick={() => setColor(color)}
                  style={{
                    transition: '0.1s ease-in',
                    backgroundColor: `${color}`,
                  }}
                >
                  {' '}
                  {scolor === color ? <MdCheck size={16} className="text-white" /> : ''}
                </div>
              ))}
            </div>
          </div>
          {/* Qty */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-base text-ld font-semibold">QTY:</span>
            <div className="flex items-center text-bodytext border border-ld rounded-md">
              <button
                type="button"
                onClick={() => handleQuantityChange(false)}
                className="h-10 w-10 flex items-center justify-center hover:bg-accent"
              >
                <span className="text-xl">-</span>
              </button>
              <input
                type="text"
                readOnly
                value={count}
                className="w-12 text-center h-10 border-x border-ld"
              />
              <button
                type="button"
                onClick={() => handleQuantityChange(true)}
                className="h-10 w-10 flex items-center justify-center hover:bg-accent"
              >
                <span className="text-xl">+</span>
              </button>
            </div>
          </div>
          <hr className="h-px border-0 bg-gray-200 dark:bg-gray-700 my-6" />
          {/* Action Buttons */}
          <div className="flex gap-3 items-center mb-6">
            <Button className="px-6 rounded-md" onClick={handleAddToCart}>
              Buy now
            </Button>
            <Button variant={'destructive'} className="px-6 rounded-md" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
          <p className="text-sm text-ld ">Dispatched in 2-3 weeks</p>
          <Link to="" className="text-sm text-ld text-primary-ld font-medium">
            Why the longer time for delivery?
          </Link>
        </>
      ) : (
        'No product'
      )}
    </>
  );
};

export default ProductDetail;
