import BasicDialog from 'src/components/shadcn-ui/Dialog/BasicDialog';
import BasicDialogCode from 'src/components/shadcn-ui/Dialog/BasicDialog.tsx?raw';
import DialogWithCustomCloseButton from 'src/components/shadcn-ui/Dialog/DialogWithCustomCloseButton';
import DialogWithCustomCloseButtonCode from 'src/components/shadcn-ui/Dialog/DialogWithCustomCloseButton.tsx?raw';
import DialogWithForm from 'src/components/shadcn-ui/Dialog/DialogWithForm';
import DialogWithFormCode from 'src/components/shadcn-ui/Dialog/DialogWithForm.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Dialog",
  },
];
const ShadcnDialog = () => {
  return (
    <>
      <BreadcrumbComp title="Dialog" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicDialog />
          <CodeDialog>{BasicDialogCode}</CodeDialog>
        </div>
        <div>
          <DialogWithCustomCloseButton />
          <CodeDialog>{DialogWithCustomCloseButtonCode}</CodeDialog>
        </div>
        <div>
          <DialogWithForm />
          <CodeDialog>{DialogWithFormCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default ShadcnDialog