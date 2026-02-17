import DisableCheckCode from "src/components/headless-form/Checkbox/Codes/DisableCheckCode.tsx?raw";
import TransitionCheckCode from "src/components/headless-form/Checkbox/Codes/TransitionCheckCode.tsx?raw";
import UsingHtmlFormCode from "src/components/headless-form/Checkbox/Codes/UsingHtmlFormCode.tsx?raw";
import UsingUncontrolledCode from "src/components/headless-form/Checkbox/Codes/UsingUncontrolledCode.tsx?raw";
import WithDescriptionCode from "src/components/headless-form/Checkbox/Codes/WithDescriptionCode.tsx?raw";
import WithLabelCode from "src/components/headless-form/Checkbox/Codes/WithLabelCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import DisableCheckBox from "src/components/headless-form/Checkbox/DisableCheckBox";
import RenderAsDiv from "src/components/headless-form/Checkbox/RenderAsDiv";
import RenderAsProps from "src/components/headless-form/Checkbox/RenderAsProps";
import TransitionCheckbox from "src/components/headless-form/Checkbox/TransitionCheckbox";
import UsingHtmlForm from "src/components/headless-form/Checkbox/UsingHtmlForm";
import UsingUncontrolled from "src/components/headless-form/Checkbox/UsingUnctrolled";
import WithDescription from "src/components/headless-form/Checkbox/WithDescription";
import WithLable from "src/components/headless-form/Checkbox/WithLable";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Checkbox",
  },
];

const HeadlessCheckbox = () => {
  return (
    <div>
      <BreadcrumbComp title="Checkbox" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <WithLable />
          <CodeDialog>{WithLabelCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithDescription />
          <CodeDialog>{WithDescriptionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableCheckBox />
          <CodeDialog>{DisableCheckCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <UsingHtmlForm />
          <CodeDialog>{UsingHtmlFormCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <UsingUncontrolled />
          <CodeDialog>{UsingUncontrolledCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <TransitionCheckbox />
          <CodeDialog>{TransitionCheckCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <RenderAsDiv />
        </div>
        <div className="col-span-12">
          <RenderAsProps />
        </div>
      </div>
    </div>
  )
}

export default HeadlessCheckbox