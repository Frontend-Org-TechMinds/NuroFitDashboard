import BasicButtonsCode from "src/components/headless-form/Button/Codes/BasicButtonsCode.tsx?raw";
import DisableButtonsCode from "src/components/headless-form/Button/Codes/DisableButtonsCode.tsx?raw";
import DisableOutlineBtn from "src/components/headless-form/Button/Codes/DisableOutlineBtnCode.tsx?raw";
import LightButtonsCode from "src/components/headless-form/Button/Codes/LightButtonsCode.tsx?raw";
import RoundedOutlinedBtnCode from "src/components/headless-form/Button/Codes/RoundedOutlinedBtnCode.tsx?raw";
import SquareOutlineBtnCode from "src/components/headless-form/Button/Codes/SquareOutlineBtnCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicButtons from "src/components/headless-form/Button/BasicButtons";
import DisableButton from "src/components/headless-form/Button/DisableButton";
import DisableOutlineButtons from "src/components/headless-form/Button/DisableOutlineButtons";
import LightButtons from "src/components/headless-form/Button/LightButtons";
import RoundedOutlineBtn from "src/components/headless-form/Button/RoundedOutlineBtn";
import SquareOutlineBtn from "src/components/headless-form/Button/SquareOutlineBtn";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Button",
  },
];

const HeadlessButtons = () => {
  return (
    <>
      <BreadcrumbComp title="Button" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className=" col-span-12">
          <BasicButtons />
          <CodeDialog>{BasicButtonsCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <LightButtons />
          <CodeDialog>{LightButtonsCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <RoundedOutlineBtn />
          <CodeDialog>{RoundedOutlinedBtnCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <SquareOutlineBtn />
          <CodeDialog>{SquareOutlineBtnCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisableButton />
          <CodeDialog>{DisableButtonsCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisableOutlineButtons />
          <CodeDialog>{DisableOutlineBtn}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessButtons