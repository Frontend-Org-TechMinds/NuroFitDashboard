import InputWithDescriptionCode from "src/components/headless-form/Input/Codes/InputWithDescriptionCode.tsx?raw";
import InputWithLblCode from "src/components/headless-form/Input/Codes/InputWithLblCode.tsx?raw";
import SquareWithLblCode from "src/components/headless-form/Input/Codes/SquareInputCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import DisabledInput from "src/components/headless-form/Input/DisableInput";
import InputWithDescription from "src/components/headless-form/Input/InputWithDescription";
import InputWithLabel from "src/components/headless-form/Input/InputWithLabel";
import SquareInputWithLabel from "src/components/headless-form/Input/SquareInputWithLabel";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "input",
  },
];
const HeadlessInput = () => {
  return (
    <>
      <BreadcrumbComp title="input" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <InputWithLabel />
          <CodeDialog>{InputWithLblCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <SquareInputWithLabel />
          <CodeDialog>{SquareWithLblCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <InputWithDescription />
          <CodeDialog>{InputWithDescriptionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisabledInput />
        </div>
      </div>
    </>
  )
}

export default HeadlessInput