import BasicRadioGroupCode from "src/components/headless-form/RadioGroup/Codes/BasicRadioGroupCode.tsx?raw"
import DisabledRadioGroupCode from "src/components/headless-form/RadioGroup/Codes/DisabledRadioGroupCode.tsx?raw"
import MainRadioGroupCode from "src/components/headless-form/RadioGroup/Codes/MainRadioGroupCode.tsx?raw"
import RadioGroupWithDescCode from "src/components/headless-form/RadioGroup/Codes/RadioGroupWithDescCode.tsx?raw"
import WithHtmlRadioFormCode from "src/components/headless-form/RadioGroup/Codes/WithHtmlRadioFormCode.tsx?raw"
import CodeDialog from "src/components/shared/CodeDialog"
import BasicRadioGroup from "src/components/headless-form/RadioGroup/BasicRadioGroup"
import DisabledRadioGroup from "src/components/headless-form/RadioGroup/DisabledRadioGroup"
import MainRadioGroup from "src/components/headless-form/RadioGroup/MainRadioGroup"
import RadioGroupWithDesc from "src/components/headless-form/RadioGroup/RadioGroupWithDesc"
import WithHtmlForms from "src/components/headless-form/RadioGroup/WithHtmlForms"
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp"

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "RadioGRoup",
  },
]

const HeadlessRadioGroup = () => {
  return (
    <>
      <BreadcrumbComp title="Radio Group" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="  col-span-12">
          <MainRadioGroup />
          <CodeDialog>{MainRadioGroupCode}</CodeDialog>
        </div>

        <div className=" col-span-12">
          <RadioGroupWithDesc />
          <CodeDialog>{RadioGroupWithDescCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisabledRadioGroup />
          <CodeDialog>{DisabledRadioGroupCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <BasicRadioGroup />
          <CodeDialog>{BasicRadioGroupCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <WithHtmlForms />
          <CodeDialog>{WithHtmlRadioFormCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessRadioGroup