import DefaultRadio from 'src/components/shadcn-form/Radio/DefaultRadio';
import FormRadio from 'src/components/shadcn-form/Radio/FormRadio';

import DefaultRadioCode from 'src/components/shadcn-form/Radio/code/DefaultRadioCode.tsx?raw';
import FormRadioCode from 'src/components/shadcn-form/Radio/code/FormRadioCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Radio',
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Radio" items={BCrumb} />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <DefaultRadio />
          <CodeDialog>{DefaultRadioCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FormRadio />
          <CodeDialog>{FormRadioCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
