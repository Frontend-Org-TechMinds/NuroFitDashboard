import CheckboxWithLable from 'src/components/shadcn-form/Checkbox/CheckboxWithLable';
import DefaultChecked from 'src/components/shadcn-form/Checkbox/DefaultChecked';
import DisabledCehckboxes from 'src/components/shadcn-form/Checkbox/DisabledCehckboxes';
import FormCheckbox from 'src/components/shadcn-form/Checkbox/FormCheckbox';
import CheckboxWithText from 'src/components/shadcn-form/Checkbox/CheckboxWithText';

import CheckboxLabelCode from 'src/components/shadcn-form/Checkbox/code/CheckboxLabelCode.tsx?raw';
import DefaultCheckCode from 'src/components/shadcn-form/Checkbox/code/DefaultCheckCode.tsx?raw';
import DisabledCheckCode from 'src/components/shadcn-form/Checkbox/code/DisabledCheckCode.tsx?raw';
import FormCheckboxCode from 'src/components/shadcn-form/Checkbox/code/FormCheckboxCode.tsx?raw';
import CheckboxWithTextCode from 'src/components/shadcn-form/Checkbox/code/CheckboxWithTextCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Checkbox',
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Checkbox" items={BCrumb} />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <CheckboxWithLable />
          <CodeDialog>{CheckboxLabelCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DefaultChecked />
          <CodeDialog>{DefaultCheckCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisabledCehckboxes />
          <CodeDialog>{DisabledCheckCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FormCheckbox />
          <CodeDialog>{FormCheckboxCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <CheckboxWithText />
          <CodeDialog>{CheckboxWithTextCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
