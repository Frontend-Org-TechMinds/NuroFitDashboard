import BasicDialodCode from "src/components/headless-ui/Dialog/Code/BasicDialodCode.tsx?raw";
import FramerMotionDialogCode from "src/components/headless-ui/Dialog/Code/FramerMotionDialogCode?raw";
import ScrollableDialogCode from "src/components/headless-ui/Dialog/Code/ScrollableDialogCode.tsx?raw";
import TransitionDialogCode from "src/components/headless-ui/Dialog/Code/TransitionDialogCode.tsx?raw";
import WithBackdropCode from "src/components/headless-ui/Dialog/Code/WithBackdropCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicDialog from "src/components/headless-ui/Dialog/BasicDialog";
import DialogWithBackdrop from "src/components/headless-ui/Dialog/DialogWithBackdrop";
import FramerAnimationDialog from "src/components/headless-ui/Dialog/FramerAnimationDialog";
import ScrollableDialog from "src/components/headless-ui/Dialog/ScrollableDialog";
import TranstionDialog from "src/components/headless-ui/Dialog/TranstionDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Dialog",
  },
];

const Dialog = () => {
  return (
    <>
      <BreadcrumbComp title="Dialog" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicDialog />
          <CodeDialog>{BasicDialodCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DialogWithBackdrop />
          <CodeDialog>{WithBackdropCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ScrollableDialog />
          <CodeDialog>{ScrollableDialogCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <TranstionDialog />
          <CodeDialog>{TransitionDialogCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FramerAnimationDialog />
          <CodeDialog>{FramerMotionDialogCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default Dialog