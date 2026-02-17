import BasicTransactionCode from "src/components/headless-ui/Transition/Codes/BasicTransactionCode.tsx?raw";
import ClickTransitionCode from "src/components/headless-ui/Transition/Codes/ClickTransitionCode.tsx?raw";
import CoordinationCode from "src/components/headless-ui/Transition/Codes/CoordinationCode.tsx?raw";
import EnterLeaveTransitionCode from "src/components/headless-ui/Transition/Codes/EnterLeaveTransitionCode.tsx?raw";
import IntialTransitionCode from "src/components/headless-ui/Transition/Codes/IntialTransitionCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicTransition from "src/components/headless-ui/Transition/BasicTransition";
import ClickTransition from "src/components/headless-ui/Transition/ClickTransition";
import CoordinationTransition from "src/components/headless-ui/Transition/CoordinationTransition";
import EnterLeaveTransition from "src/components/headless-ui/Transition/EnterLeaveTransition";
import OnIntialAmmount from "src/components/headless-ui/Transition/OnIntialAmmount";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Transition",
  },
];

const Transition = () => {
  return (
    <>
      <BreadcrumbComp title="Transition" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicTransition />
          <CodeDialog>{BasicTransactionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <EnterLeaveTransition />
          <CodeDialog>{EnterLeaveTransitionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <CoordinationTransition />
          <CodeDialog>{CoordinationCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ClickTransition />
          <CodeDialog>{ClickTransitionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <OnIntialAmmount />
          <CodeDialog>{IntialTransitionCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default Transition