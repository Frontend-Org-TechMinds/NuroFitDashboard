import BasicTab from 'src/components/shadcn-ui/Tab/BasicTab';
import BasicTabCode from 'src/components/shadcn-ui/Tab/BasicTab.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Tab",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Tab" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicTab />
          <CodeDialog>{BasicTabCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page