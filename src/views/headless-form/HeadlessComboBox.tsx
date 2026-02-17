import BasicComboCode from "src/components/headless-form/Combobox/Codes/BasicComboCode.tsx?raw";
import ComboPositionCode from "src/components/headless-form/Combobox/Codes/ComboPositionCode.tsx?raw";
import ComboWithLableCode from "src/components/headless-form/Combobox/Codes/ComboWithLableCode.tsx?raw";
import DisableComboOptCode from "src/components/headless-form/Combobox/Codes/DisableComboOptCode.tsx?raw";
import DisabledCode from "src/components/headless-form/Combobox/Codes/DisabledCode.tsx?raw";
import HtmlFormsCodes from "src/components/headless-form/Combobox/Codes/HtmlFormsCodes.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import ActiveOptionDetails from "src/components/headless-form/Combobox/AcrtiveOptionDetails";
import AllowCustomVal from "src/components/headless-form/Combobox/AllowCustomVal";
import BasicComobobox from "src/components/headless-form/Combobox/BasicComobobox";
import BindingStringAsValue from "src/components/headless-form/Combobox/BindingStringAsValue";
import BindingValues from "src/components/headless-form/Combobox/BindingValues";
import ComboOnFocus from "src/components/headless-form/Combobox/ComboOnFocus";
import ComboPosition from "src/components/headless-form/Combobox/ComboPosition";
import ComboWidth from "src/components/headless-form/Combobox/ComboWidth";
import DisableCombo from "src/components/headless-form/Combobox/Disable";
import DisableComboOption from "src/components/headless-form/Combobox/DisableComboOption";
import MultipleSelectVal from "src/components/headless-form/Combobox/MultipleSelectVal";
import RenderingCombobox from "src/components/headless-form/Combobox/RenderAsDiffElements";
import VirtualScrollingCombo from "src/components/headless-form/Combobox/VirtualScroll";
import WithFramerMotion from "src/components/headless-form/Combobox/WithFramerMotion";
import WithLabel from "src/components/headless-form/Combobox/WithLabel";
import WithTransitions from "src/components/headless-form/Combobox/WithTransitions";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";


const HeadlessCombobox = () => {
  const BCrumb = [
    {
      to: "/",
      title: "Home",
    },
    {
      title: "Combobox",
    },
  ];
  return (
    <>
      <BreadcrumbComp title="Combobox" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicComobobox />
          <CodeDialog>{BasicComboCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithLabel />
          <CodeDialog>{ComboWithLableCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableCombo />
          <CodeDialog>{DisabledCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableComboOption />
          <CodeDialog>{DisableComboOptCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <AllowCustomVal />
          <CodeDialog>{HtmlFormsCodes}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ComboPosition />
          <CodeDialog>{ComboPositionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ComboWidth />
        </div>
        <div className="col-span-12">
          <WithTransitions />
        </div>
        <div className="col-span-12">
          <WithFramerMotion />
        </div>
        <div className="col-span-12">
          <BindingStringAsValue />
        </div>

        <div className="col-span-12">
          <ComboOnFocus />
        </div>
        <div className="col-span-12">
          <RenderingCombobox />
        </div>
        <div className="col-span-12">
          <BindingValues />
        </div>
        <div className="col-span-12">
          <ActiveOptionDetails />
        </div>
        <div className="col-span-12">
          <VirtualScrollingCombo />
        </div>
        <div className="col-span-12">
          <MultipleSelectVal />
        </div>
      </div>
    </>
  )
}

export default HeadlessCombobox