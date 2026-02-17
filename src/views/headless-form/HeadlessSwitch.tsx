import BasicSwitchCode from "src/components/headless-form/Switch/Codes/BasicSwitchCode.tsx?raw";
import DefaultOnCode from "src/components/headless-form/Switch/Codes/DefaultOnSwitchCode.tsx?raw";
import DisableSwitchesCode from "src/components/headless-form/Switch/Codes/DisableSwitchesCode.tsx?raw";
import RenderAsElements from "src/components/headless-form/Switch/Codes/RenderAsElements.tsx?raw";
import WithLabelSwitchCode from "src/components/headless-form/Switch/Codes/WithLabelSwitchCode.tsx?raw";
import WithTransitionCode from "src/components/headless-form/Switch/Codes/WithTransitionCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicSwitches from "src/components/headless-form/Switch/BasicSwitches";
import DefaultOnSwitches from "src/components/headless-form/Switch/DefaultOnSwitches";
import DisabledSwitches from "src/components/headless-form/Switch/DisabledSwitches";
import RenderSwitches from "src/components/headless-form/Switch/RenderSwitches";
import WithLabelSwitch from "src/components/headless-form/Switch/WithLabelSwitch";
import WithTransitionsSwitch from "src/components/headless-form/Switch/WithTransitions";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";


const HeadlessSwitch = () => {
  const BCrumb = [
    {
      to: "/",
      title: "Home",
    },
    {
      title: "Switch",
    },
  ];
  return (
    <>
      <BreadcrumbComp title="Switch" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicSwitches />
          <CodeDialog>{BasicSwitchCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DefaultOnSwitches />
          <CodeDialog>{DefaultOnCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisabledSwitches />
          <CodeDialog>{DisableSwitchesCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithLabelSwitch />
          <CodeDialog>{WithLabelSwitchCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithTransitionsSwitch />
          <CodeDialog>{WithTransitionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <RenderSwitches />
          <CodeDialog>{RenderAsElements}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessSwitch