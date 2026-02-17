import BasicTooltip from 'src/components/shadcn-ui/Tooltip/BasicTooltip';
import BasicTooltipCode from 'src/components/shadcn-ui/Tooltip/BasicTooltip.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Tooltip",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Tooltip" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicTooltip />
          <CodeDialog>{BasicTooltipCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page