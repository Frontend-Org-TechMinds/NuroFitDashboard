
import BasicCard from "src/components/shadcn-ui/Card/BasicCard";
import BasicCardCode from "src/components/shadcn-ui/Card/BasicCard.tsx?raw";
import FormCard from "src/components/shadcn-ui/Card/FormCard";
import FormCardCode from "src/components/shadcn-ui/Card/FormCard.tsx?raw";
import NotificationCard from "src/components/shadcn-ui/Card/NotificationCard";
import NotificationCardCode from "src/components/shadcn-ui/Card/NotificationCard.tsx?raw";
import ChartCard from "src/components/shadcn-ui/Card/ChartCard";
import ChartCardCode from "src/components/shadcn-ui/Card/ChartCard.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";



const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Card",
  },
];
const page = () => {
  return (
    <>
      <BreadcrumbComp title="Card" items={BCrumb} />
      <div className="flex flex-col gap-7">
        <div>
          <BasicCard />
          <CodeDialog>{BasicCardCode}</CodeDialog>
        </div>
        <div>
          <FormCard />
          <CodeDialog>{FormCardCode}</CodeDialog>
        </div>
        <div>
          <NotificationCard />
          <CodeDialog>{NotificationCardCode}</CodeDialog>
        </div>
        <div>
          <ChartCard />
          <CodeDialog>{ChartCardCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default page;
