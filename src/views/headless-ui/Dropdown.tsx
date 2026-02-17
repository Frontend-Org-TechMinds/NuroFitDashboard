import ButtonActionCode from "src/components/headless-ui/Dropdown/Codes/ButtonActionCode.tsx?raw";
import DisableItemCode from "src/components/headless-ui/Dropdown/Codes/DisableItemCode.tsx?raw";
import DropdownPositionCode from "src/components/headless-ui/Dropdown/Codes/DropdownPositionCode.tsx?raw";
import DropdwonWidthCode from "src/components/headless-ui/Dropdown/Codes/DropdwonWidthCode.tsx?raw";
import GroupItemCode from "src/components/headless-ui/Dropdown/Codes/GroupItemCode.tsx?raw";
import LinkDropdownCode from "src/components/headless-ui/Dropdown/Codes/LinkDropdownCode.tsx?raw";
import SepratingItemsCode from "src/components/headless-ui/Dropdown/Codes/SepratingItemsCode.tsx?raw";
import BasicDialogCode from "src/components/shadcn-ui/Dialog/code/BasicDialogCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicDropdown from "src/components/headless-ui/Dropdown/BasicDropdown";
import ButtonDropdown from "src/components/headless-ui/Dropdown/ButtonDropdown";
import ClosingManually from "src/components/headless-ui/Dropdown/ClosingManually";
import DisablingItem from "src/components/headless-ui/Dropdown/DisablingItem";
import DropDownPosition from "src/components/headless-ui/Dropdown/DropDownPosition";
import DropdownWidth from "src/components/headless-ui/Dropdown/DropdownWidth";
import FramerMotion from "src/components/headless-ui/Dropdown/FramerMotion";
import GroupingItems from "src/components/headless-ui/Dropdown/GroupingItems";
import LinkDropdown from "src/components/headless-ui/Dropdown/LinkDropdown";
import RendringElements from "src/components/headless-ui/Dropdown/RendringElements";
import SepratorDropdown from "src/components/headless-ui/Dropdown/SepraterDropdown";
import TransitionDropdown from "src/components/headless-ui/Dropdown/TransitionDropdown";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Dropdown",
  },
];

const Dropdown = () => {
  return (
    <>
      <BreadcrumbComp title="Dropdown" items={BCrumb} />
      <div className="flex flex-col gap-7">
        <div className="">
          <BasicDropdown />
          <CodeDialog>{BasicDialogCode}</CodeDialog>
        </div>
        <div className="">
          <LinkDropdown />
          <CodeDialog>{LinkDropdownCode}</CodeDialog>
        </div>
        <div className="">
          <ButtonDropdown />
          <CodeDialog>{ButtonActionCode}</CodeDialog>
        </div>
        <div className="">
          <DisablingItem />
          <CodeDialog>{DisableItemCode}</CodeDialog>
        </div>
        <div className="">
          <SepratorDropdown />
          <CodeDialog>{SepratingItemsCode}</CodeDialog>
        </div>
        <div className="">
          <GroupingItems />
          <CodeDialog>{GroupItemCode}</CodeDialog>
        </div>
        <div >
          <DropDownPosition />
          <CodeDialog>{DropdownPositionCode}</CodeDialog>
        </div>
        <div>
          <DropdownWidth />
          <CodeDialog>{DropdwonWidthCode}</CodeDialog>
        </div>
        <div >
          <TransitionDropdown />
        </div>
        <div >
          <FramerMotion />
        </div>
        <div >
          <ClosingManually />
        </div>
        <div>
          <RendringElements />
        </div>
      </div>
    </>
  )
}

export default Dropdown