import SimpleInput from 'src/components/shadcn-form/Input/SimpleInput';
import InputWithLabel from 'src/components/shadcn-form/Input/InputWithLabel';
import Forminput from 'src/components/shadcn-form/Input/Forminput';
import OtpInput from 'src/components/shadcn-form/Input/OtpInput';
import DisabledInput from 'src/components/shadcn-form/Input/DisabledInput';
import OtpInputSeprator from 'src/components/shadcn-form/Input/OtpInputSeprator';
import ControlledOtpInput from 'src/components/shadcn-form/Input/ControlledOtpInput';
import DefaultTextarea from 'src/components/shadcn-form/Input/DefaultTextarea';
import TextareaWithText from 'src/components/shadcn-form/Input/TextareaWithText';
import FormwithTextarea from 'src/components/shadcn-form/Input/FormwithTextarea';

import SimpleInputCode from 'src/components/shadcn-form/Input/code/SimpleInputCode.tsx?raw';
import InputLabelCode from 'src/components/shadcn-form/Input/code/InputLabelCode.tsx?raw';
import InputWithButtonCode from 'src/components/shadcn-form/Input/code/InputWithButtonCode.tsx?raw';
import DisableInputWithButtonCode from 'src/components/shadcn-form/Input/code/DisableInputWithButtonCode.tsx?raw';
import DefaultTextareaCode from 'src/components/shadcn-form/Input/code/DefaultTextareaCode.tsx?raw';
import TextareaWithTextCode from 'src/components/shadcn-form/Input/code/TextareaWithTextCode.tsx?raw';
import FormwithTextareaCode from 'src/components/shadcn-form/Input/code/FormwithTextareaCode.tsx?raw';
import OtpInputCode from 'src/components/shadcn-form/Input/code/OtpInputCode.tsx?raw';
import OtpInputSepratorCode from 'src/components/shadcn-form/Input/code/OtpInputSepratorCode.tsx?raw';
import ControlledOtpInputCode from 'src/components/shadcn-form/Input/code/ControlledOtpInputCode.tsx?raw';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    href: '',
    title: 'Input',
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Input" items={BCrumb} />
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <SimpleInput />
          <CodeDialog>{SimpleInputCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <InputWithLabel />
          <CodeDialog>{InputLabelCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <Forminput />
          <CodeDialog>{InputWithButtonCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisabledInput />
          <CodeDialog>{DisableInputWithButtonCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DefaultTextarea />
          <CodeDialog>{DefaultTextareaCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <TextareaWithText />
          <CodeDialog>{TextareaWithTextCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FormwithTextarea />
          <CodeDialog>{FormwithTextareaCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <OtpInput />
          <CodeDialog>{OtpInputCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <OtpInputSeprator />
          <CodeDialog>{OtpInputSepratorCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ControlledOtpInput />
          <CodeDialog>{ControlledOtpInputCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
