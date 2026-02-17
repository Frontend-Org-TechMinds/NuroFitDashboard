import BasicSelectCode from "src/components/headless-form/Select/Code/BasicSelectCode.tsx?raw";
import DisableSelectCode from "src/components/headless-form/Select/Code/DisableSelectCode.tsx?raw";
import WithDescriptionSelectCode from "src/components/headless-form/Select/Code/WithDescriptionSelectCode.tsx?raw";
import WithLabelSelectCode from "src/components/headless-form/Select/Code/WithLabelSelectCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicSelect from "src/components/headless-form/Select/BasicSelect";
import DisabledSelect from "src/components/headless-form/Select/DisableSelect";
import WithDescriptionSelect from "src/components/headless-form/Select/WithDescriptionSelect";
import WithLabelSelect from "src/components/headless-form/Select/WithLabelSelect";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";


const HeadlessSelect = () => {
  const BCrumb = [
    {
      to: "/",
      title: "Home",
    },
    {
      title: "Select",
    },
  ];
  return (
    <>
      <BreadcrumbComp title="Select" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className=" col-span-12">
          <BasicSelect />
          <CodeDialog>{BasicSelectCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <WithLabelSelect />
          <CodeDialog>{WithLabelSelectCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <WithDescriptionSelect />
          <CodeDialog>{WithDescriptionSelectCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisabledSelect />
          <CodeDialog>{DisableSelectCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessSelect