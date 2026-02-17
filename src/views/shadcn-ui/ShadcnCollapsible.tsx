
import BasicCollapse from "src/components/shadcn-ui/Collapsible/BasicCollapse";
import BasicCollapseCode from "src/components/shadcn-ui/Collapsible/BasicCollapse.tsx?raw";
import AdvanceCollapse from "src/components/shadcn-ui/Collapsible/AdvanceCollapse";
import AdvanceCollapseCode from "src/components/shadcn-ui/Collapsible/AdvanceCollapse.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Collapsible",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Collapsible" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicCollapse />
          <CodeDialog>{BasicCollapseCode}</CodeDialog>
        </div>
        <div>
          <AdvanceCollapse />
          <CodeDialog>{AdvanceCollapseCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
