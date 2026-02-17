import WithLabelCode from "src/components/headless-form/Checkbox/Codes/WithLabelCode.tsx?raw";
import BasicTextareaCode from "src/components/headless-form/Textarea/Code/BasicTextareaCode.tsx?raw";
import DisableTextAreaCode from "src/components/headless-form/Textarea/Code/DisableTextAreaCode.tsx?raw";
import WithDescriptionTextareaCode from "src/components/headless-form/Textarea/Code/WithDescriptionTextareaCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicTextarea from "src/components/headless-form/Textarea/BasicTextarea";
import DisableTextarea from "src/components/headless-form/Textarea/DisableTextArea";
import WithDescriptionTextarea from "src/components/headless-form/Textarea/WithDescriptionTextarea";
import WithLabelTextarea from "src/components/headless-form/Textarea/WithLabel";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";


const HeadlessTextarea = () => {
  const BCrumb = [
    {
      to: "/",
      title: "Home",
    },
    {
      title: "Textarea",
    },
  ];
  return (
    <>
      <BreadcrumbComp title="Textarea" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicTextarea />
          <CodeDialog>{BasicTextareaCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithLabelTextarea />
          <CodeDialog>{WithLabelCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <WithDescriptionTextarea />
          <CodeDialog>{WithDescriptionTextareaCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableTextarea />
          <CodeDialog>{DisableTextAreaCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default HeadlessTextarea