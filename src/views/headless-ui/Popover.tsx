import BasicPopoverCode from "src/components/headless-ui/Popover/Code/BasicPopoverCode.tsx?raw";
import ClosingManuallyCode from "src/components/headless-ui/Popover/Code/ClosingManuallyCode.tsx?raw";
import FramerPopoverCode from "src/components/headless-ui/Popover/Code/FramerPopoverCode.tsx?raw";
import GroupingPopoverCode from "src/components/headless-ui/Popover/Code/GroupingPopoverCode.tsx?raw";
import PopoverBgDropcode from "src/components/headless-ui/Popover/Code/PopoverBgDropcode.tsx?raw";
import PopoverPositionCode from "src/components/headless-ui/Popover/Code/PopoverPositionCode.tsx?raw";
import PopoverTransitionCode from "src/components/headless-ui/Popover/Code/PopoverTransitionCode.tsx?raw";
import PopoverWidthCode from "src/components/headless-ui/Popover/Code/PopoverWidthCode.tsx?raw";
import RenderPopoverCode from "src/components/headless-ui/Popover/Code/RenderPopoverCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicPopover from "src/components/headless-ui/Popover/BasicPopover";
import ClosingPopoverManual from "src/components/headless-ui/Popover/ClosingPopoverManual";
import FramerMotionPopover from "src/components/headless-ui/Popover/FramerMotionPopover";
import GroupingPopover from "src/components/headless-ui/Popover/GroupingPopover";
import PopoverBackdrops from "src/components/headless-ui/Popover/PopoverBackdrop";
import PopoverPositioning from "src/components/headless-ui/Popover/PopoverPositioning";
import PopoverTransition from "src/components/headless-ui/Popover/PopoverTransition";
import PopoverWidth from "src/components/headless-ui/Popover/PopoverWidth";
import RenderAsElement from "src/components/headless-ui/Popover/RenderAsElement";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Popover",
  },
];

const Popover = () => {
  return (
    <>
      <BreadcrumbComp title="Popover" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicPopover />
          <CodeDialog>{BasicPopoverCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <GroupingPopover />
          <CodeDialog>{GroupingPopoverCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <PopoverWidth />
          <CodeDialog>{PopoverWidthCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <PopoverPositioning />
          <CodeDialog>{PopoverPositionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <PopoverBackdrops />
          <CodeDialog>{PopoverBgDropcode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <PopoverTransition />
          <CodeDialog>{PopoverTransitionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FramerMotionPopover />
          <CodeDialog>{FramerPopoverCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ClosingPopoverManual />
          <CodeDialog>{ClosingManuallyCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <RenderAsElement />
          <CodeDialog>{RenderPopoverCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default Popover