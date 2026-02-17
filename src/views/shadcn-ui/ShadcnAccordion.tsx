import BasicAccordion from "src/components/shadcn-ui/Accordion/BasicAccordion";
import BasicAccordionCode from "src/components/shadcn-ui/Accordion/BasicAccordion.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";


const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Accordion",
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Accordion" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicAccordion />
          <CodeDialog>{BasicAccordionCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;