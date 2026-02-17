
import BasicAlert from 'src/components/shadcn-ui/Alert/BasicAlert';
import BasicAlertCode from 'src/components/shadcn-ui/Alert/BasicAlert.tsx?raw';
import LightAlertCode from 'src/components/shadcn-ui/Alert/LightAlert.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import LightAlert from 'src/components/shadcn-ui/Alert/LightAlert';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Alert",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Alerts" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicAlert />
          <CodeDialog>{BasicAlertCode}</CodeDialog>
        </div>
        <div>
          <LightAlert />
          <CodeDialog>{LightAlertCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page