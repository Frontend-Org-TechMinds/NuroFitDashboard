
import BasicCombobox from "src/components/shadcn-ui/Combobox/BasicCombobox";
import BasicComboboxCode from "src/components/shadcn-ui/Combobox/BasicCombobox.tsx?raw";
import PopoverCombobox from "src/components/shadcn-ui/Combobox/PopoverCombobox";
import PopoverComboboxCode from "src/components/shadcn-ui/Combobox/PopoverCombobox.tsx?raw";
import DropdownCombobox from "src/components/shadcn-ui/Combobox/DropdownCombobox";
import DropdownComboboxCode from "src/components/shadcn-ui/Combobox/DropdownCombobox.tsx?raw";
import FormCombo from "src/components/shadcn-ui/Combobox/FormCombo";
import FormComboCode from "src/components/shadcn-ui/Combobox/FormCombo.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Combobox",
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Combobox" items={BCrumb} />
      <div className="flex flex-col gap-7">
        <div>
          <BasicCombobox />
          <CodeDialog>{BasicComboboxCode}</CodeDialog>
        </div>
        <div>
          <PopoverCombobox />
          <CodeDialog>{PopoverComboboxCode}</CodeDialog>
        </div>
        <div>
          <DropdownCombobox />
          <CodeDialog>{DropdownComboboxCode}</CodeDialog>
        </div>
        <div>
          <FormCombo />
          <CodeDialog>{FormComboCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
