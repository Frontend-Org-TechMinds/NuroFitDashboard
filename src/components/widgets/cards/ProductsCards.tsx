
/*--Products Cards Images--*/
import proimg1 from "/src/assets/images/products/s2.jpg";
import proimg2 from "/src/assets/images/products/s5.jpg";
import proimg3 from "/src/assets/images/products/s8.jpg";
import proimg4 from "/src/assets/images/products/s11.jpg";
import { IconBasket } from "@tabler/icons-react";
import { Link } from "react-router";
import CardBox from "src/components/shared/CardBox";
import { Button } from "src/components/ui/button";
import { Icon } from "@iconify/react/dist/iconify.js";
/*--Products Cards--*/
const productsCardData = [
  {
    title: "Boat Headphone",
    link: "/",
    photo: proimg1,
    salesPrice: 375,
    price: 285,
    rating: 4,
  },
  {
    title: "MacBook Air Pro",
    link: "/",
    photo: proimg2,
    salesPrice: 650,
    price: 900,
    rating: 5,
  },
  {
    title: "Red Valvet Dress",
    link: "/",
    photo: proimg3,
    salesPrice: 150,
    price: 200,
    rating: 3,
  },
  {
    title: "Cute Soft Teddybear",
    link: "/",
    photo: proimg4,
    salesPrice: 285,
    price: 345,
    rating: 2,
  },
];

const ProductsCards = () => {
  const renderStars = (rating: number) => {
    const totalStars = 5
    let stars = []
    for (let i = 1; i <= totalStars; i++) {
      stars.push(
        <Icon
          key={i}
          icon={i <= rating ? 'solar:star-bold' : 'solar:star-linear'}
          className={`w-4 h-4 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
        />
      )
    }
    return stars
  }
  return (
    <>
      <div className="grid grid-cols-12 gap-[30px]">
        {productsCardData.map((item, i) => (
          <div className="lg:col-span-3 md:col-span-6 col-span-12" key={i}>
            <Link to={item.link} className="group">
              <CardBox className="p-0 overflow-hidden ">
                <div className="relative">
                  <img src={item.photo} alt="MatDash" />
                </div>
                <div className="relative pt-6 px-6 pb-6">
                  <Button
                    className="absolute right-0 top-2 h-8 w-8 -mt-6 mr-6 z-1"
                  >
                    <IconBasket size={15} />
                  </Button>
                  <h5 className="text-lg mb-1">{item.title}</h5>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h6 className="text-h6">${item.price}</h6>
                      <span className="text-sm font-medium line-through text-bodytext">
                        ${item.salesPrice}
                      </span>
                    </div>
                    <div className='flex'>{renderStars(item.rating)}</div>
                  </div>
                </div>
              </CardBox>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductsCards;
