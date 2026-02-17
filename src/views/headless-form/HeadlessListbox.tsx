import BasicListCode from "src/components/headless-form/Listbox/Codes/BasicListCode.tsx?raw";
import DisableListboxCode from "src/components/headless-form/Listbox/Codes/DisableListboxCode.tsx?raw";
import DisableListboxOptionCode from "src/components/headless-form/Listbox/Codes/DisableListboxOptionCode.tsx?raw";
import LabelWithListcode from "src/components/headless-form/Listbox/Codes/LabelWithListcode.tsx?raw";
import ListBoxWithHtmlCode from "src/components/headless-form/Listbox/Codes/ListBoxWithHtmlCode.tsx?raw";
import ListDescCode from "src/components/headless-form/Listbox/Codes/ListDescCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicListbox from "src/components/headless-form/Listbox/BasicListbox";
import DisableListBox from "src/components/headless-form/Listbox/DisableListbox";
import DisableListAll from "src/components/headless-form/Listbox/DisableListBoxAll";
import HorizontalListBox from "src/components/headless-form/Listbox/HorizontalListBox";
import LabelListbox from "src/components/headless-form/Listbox/LabelListbox";
import ListboxFramerMotion from "src/components/headless-form/Listbox/ListboxFramerMotion";
import TransitionListBox from "src/components/headless-form/Listbox/ListboxTransition";
import ListBoxWidth from "src/components/headless-form/Listbox/ListboxWidth";
import ListboxWithDescription from "src/components/headless-form/Listbox/ListboxWithDescription";
import ListBoxWithHtmlForm from "src/components/headless-form/Listbox/ListBoxWithHtmlForm";
import ListboxWithMultipleVal from "src/components/headless-form/Listbox/ListboxWithMultipleVal";
import RenderingAsDiffElemtns from "src/components/headless-form/Listbox/RenderingAsDiffElemtns";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Listbox",
  },
];

const HeadlessListbox = () => {
  return (
    <>
      <BreadcrumbComp title="Listbox" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicListbox />
          <CodeDialog>{BasicListCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <LabelListbox />
          <CodeDialog>{LabelWithListcode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisableListAll />
          <CodeDialog>{DisableListboxCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <DisableListBox />
          <CodeDialog>{DisableListboxOptionCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <ListboxWithDescription />
          <CodeDialog>{ListDescCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <ListBoxWithHtmlForm />
          <CodeDialog>{ListBoxWithHtmlCode}</CodeDialog>
        </div>
        <div className=" col-span-12">
          <ListBoxWidth />
        </div>
        <div className=" col-span-12">
          <HorizontalListBox />
        </div>
        <div className=" col-span-12">
          <TransitionListBox />
        </div>
        <div className=" col-span-12">
          <ListboxFramerMotion />
        </div>
        <div className=" col-span-12">
          <ListboxWithMultipleVal />
        </div>
        <div className=" col-span-12">
          <RenderingAsDiffElemtns />
        </div>
      </div>
    </>
  )
}

export default HeadlessListbox