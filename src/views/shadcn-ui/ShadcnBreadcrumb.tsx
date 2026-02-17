import BasicBreadcrumb from 'src/components/shadcn-ui/Breadcrumb/BasicBreadcrumb';
import BasicBreadcrumbCode from 'src/components/shadcn-ui/Breadcrumb/BasicBreadcrumb.tsx?raw';
import BreadcrumbWithSeparator from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithSeparator';
import BreadcrumbWithSeparatorCode from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithSeparator.tsx?raw';
import BreadcrumbWithDropdown from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithDropdown';
import BreadcrumbWithDropdownCode from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithDropdown.tsx?raw';
import BreadcrumbWithEllipsis from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithEllipsis';
import BreadcrumbWithEllipsisCode from 'src/components/shadcn-ui/Breadcrumb/BreadcrumbWithEllipsis.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Breadcrumb",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Breadcrumb" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicBreadcrumb />
          <CodeDialog>{BasicBreadcrumbCode}</CodeDialog>
        </div>
        <div>
          <BreadcrumbWithSeparator />
          <CodeDialog>{BreadcrumbWithSeparatorCode}</CodeDialog>
        </div>
        <div>
          <BreadcrumbWithDropdown />
          <CodeDialog>{BreadcrumbWithDropdownCode}</CodeDialog>
        </div>
        <div>
          <BreadcrumbWithEllipsis />
          <CodeDialog>{BreadcrumbWithEllipsisCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page