import BasicDropdown from 'src/components/shadcn-ui/Dropdown/BasicDropdown';
import BasicDropdownCode from 'src/components/shadcn-ui/Dropdown/BasicDropdown.tsx?raw';
import DropdownWithRadio from 'src/components/shadcn-ui/Dropdown/DropdownWithRadio';
import DropdownWithRadioCode from 'src/components/shadcn-ui/Dropdown/DropdownWithRadio.tsx?raw';
import { DropdownMenuCheckboxes } from 'src/components/shadcn-ui/Dropdown/DropdownMenuCheckboxes';
import DropdownMenuCheckboxesCode from 'src/components/shadcn-ui/Dropdown/DropdownMenuCheckboxes.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Dropdown",
  },
];

const ShadcnDropdown = () => {
  return (
    <>
      <BreadcrumbComp title="Dropdown" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicDropdown />
          <CodeDialog>{BasicDropdownCode}</CodeDialog>
        </div>
        <div>
          <DropdownWithRadio />
          <CodeDialog>{DropdownWithRadioCode}</CodeDialog>
        </div>
        <div>
          <DropdownMenuCheckboxes />
          <CodeDialog>{DropdownMenuCheckboxesCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default ShadcnDropdown