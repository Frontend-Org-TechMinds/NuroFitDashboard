import BasicDrawer from 'src/components/shadcn-ui/Drawer/BasicDrawer';
import BasicDrawerCode from 'src/components/shadcn-ui/Drawer/BasicDrawer.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Drawer',
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Drawer" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          {/* <BasicDropdown /> */}
          <BasicDrawer />
          <CodeDialog>{BasicDrawerCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
