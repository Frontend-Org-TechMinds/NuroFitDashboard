import BasicSkeleton from 'src/components/shadcn-ui/Skeleton/BasicSkeleton';
import BasicSkeletonCode from 'src/components/shadcn-ui/Skeleton/BasicSkeleton.tsx?raw';
import CardSkeleton from 'src/components/shadcn-ui/Skeleton/CardSkeleton';
import CardSkeletonCode from 'src/components/shadcn-ui/Skeleton/CardSkeleton.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Skeleton",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Skeleton" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicSkeleton />
          <CodeDialog>{BasicSkeletonCode}</CodeDialog>
        </div>
        <div>
          <CardSkeleton />
          <CodeDialog>{CardSkeletonCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page