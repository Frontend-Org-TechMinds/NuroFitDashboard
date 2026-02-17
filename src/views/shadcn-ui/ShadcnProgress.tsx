import BasicProgressbar from 'src/components/shadcn-ui/Progressbar/BasicProgressbar';
import BasicProgressbarCode from 'src/components/shadcn-ui/Progressbar/BasicProgressbar.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Progressbar",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Progressbar" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicProgressbar />
          <CodeDialog>{BasicProgressbarCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page