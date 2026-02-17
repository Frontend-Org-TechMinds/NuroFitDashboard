import DefaultSelect from 'src/components/shadcn-form/Select/DefaultSelect';
import ScrollableSelect from 'src/components/shadcn-form/Select/ScrollableSelect';
import FormSelect from 'src/components/shadcn-form/Select/FormSelect';

import DefaultSelectCode from 'src/components/shadcn-form/Select/code/DefaultSelectCode.tsx?raw';
import ScrollableSelectCode from 'src/components/shadcn-form/Select/code/ScrollableSelectCode.tsx?raw';
import FormSelectCode from 'src/components/shadcn-form/Select/code/FormSelectCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Select',
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Select" items={BCrumb} />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <DefaultSelect />
          <CodeDialog>{DefaultSelectCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ScrollableSelect />
          <CodeDialog>{ScrollableSelectCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FormSelect />
          <CodeDialog>{FormSelectCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
