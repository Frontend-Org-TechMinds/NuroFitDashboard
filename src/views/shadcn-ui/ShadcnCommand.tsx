
import BasicCommand from "src/components/shadcn-ui/Command/BasicCommand";
import BasicCommandCode from "src/components/shadcn-ui/Command/BasicCommand.tsx?raw";
import DialogCommand from "src/components/shadcn-ui/Command/DialogCommand";
import DialogCommandCode from "src/components/shadcn-ui/Command/DialogCommand.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Command",
  },
];
const page = () => {
  return (
    <div>
      <BreadcrumbComp title="Command" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicCommand />
          <CodeDialog>{BasicCommandCode}</CodeDialog>
        </div>
        <div>
          <DialogCommand />
          <CodeDialog>{DialogCommandCode}</CodeDialog>
        </div>
      </div>
    </div>
  );
};

export default page;
