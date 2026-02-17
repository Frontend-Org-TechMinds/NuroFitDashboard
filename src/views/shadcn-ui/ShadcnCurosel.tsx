
import BasicCarousel from 'src/components/shadcn-ui/Carousel/BasicCarousel';
import BasicCarouselCode from 'src/components/shadcn-ui/Carousel/BasicCarousel.tsx?raw';
import CarouselWithultipleItem from 'src/components/shadcn-ui/Carousel/CarouselWithultipleItem';
import CarouselWithultipleItemCode from 'src/components/shadcn-ui/Carousel/CarouselWithultipleItem.tsx?raw';
import { VerticalCarousel } from 'src/components/shadcn-ui/Carousel/VerticalCarousel';
import VerticalCarouselCode from 'src/components/shadcn-ui/Carousel/VerticalCarousel.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';



const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Curosel",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Curosel" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicCarousel />
          <CodeDialog>{BasicCarouselCode}</CodeDialog>
        </div>
        <div>
          <VerticalCarousel />
          <CodeDialog>{VerticalCarouselCode}</CodeDialog>
        </div>
        <div>
          <CarouselWithultipleItem />
          <CodeDialog>{CarouselWithultipleItemCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page