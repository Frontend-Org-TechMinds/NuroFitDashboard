import DisabledFieldsetCode from "src/components/headless-form/Fieldset/Codes/DisableFieldsetCode.tsx?raw";
import FieldsetCode from "src/components/headless-form/Fieldset/Codes/FieldsetCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import DisableFieldset from "src/components/headless-form/Fieldset/DisableFieldset";
import MainFieldset from "src/components/headless-form/Fieldset/MainFieldset";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Fieldset",
  },
];

const HeadlessFieldset = () => {
  return (
    <>
      <BreadcrumbComp title="Fieldset" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <MainFieldset />
          <CodeDialog>{FieldsetCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableFieldset />
          <CodeDialog>{DisabledFieldsetCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessFieldset