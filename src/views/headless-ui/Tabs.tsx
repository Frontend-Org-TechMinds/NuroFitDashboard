import BasicTabsCode from "src/components/headless-ui/Tabs/Code/BasicTabsCode.tsx?raw"
import DisableTabCode from "src/components/headless-ui/Tabs/Code/DisableTabCode.tsx?raw"
import ListingTabChangeCode from "src/components/headless-ui/Tabs/Code/ListingTabChangeCode.tsx?raw"
import ManuallActiveTabCodes from "src/components/headless-ui/Tabs/Code/ManuallActiveTabCode.tsx?raw"
import SpecifiedDefaultCode from "src/components/headless-ui/Tabs/Code/SpecifiedDefaultCode.tsx?raw"
import VerticalTabsCode from "src/components/headless-ui/Tabs/Code/VerticalTabsCode.tsx?raw"
import CodeDialog from "src/components/shared/CodeDialog"
import BasicTabs from "src/components/headless-ui/Tabs/BasicTabs"
import ControllTabSelect from "src/components/headless-ui/Tabs/ControllTabSelect"
import DisableTab from "src/components/headless-ui/Tabs/DisableTab"
import ListingForChangeTab from "src/components/headless-ui/Tabs/ListingForChangeTab"
import MannuallActiveTab from "src/components/headless-ui/Tabs/MannuallActiveTab"
import RenderAsElementTab from "src/components/headless-ui/Tabs/RenderAsElementTab"
import SpecifiedTab from "src/components/headless-ui/Tabs/SpecifiedTab"
import VerticalTabs from "src/components/headless-ui/Tabs/VerticalTabs"
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp"

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Tabs",
  },
];

const Tabs = () => {
  return (
    <>
      <BreadcrumbComp title="Tabs" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicTabs />
          <CodeDialog>{BasicTabsCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <VerticalTabs />
          <CodeDialog>{VerticalTabsCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisableTab />
          <CodeDialog>{DisableTabCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <MannuallActiveTab />
          <CodeDialog>{ManuallActiveTabCodes}</CodeDialog>
        </div>
        <div className="col-span-12">
          <SpecifiedTab />
          <CodeDialog>{SpecifiedDefaultCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ListingForChangeTab />
          <CodeDialog>{ListingTabChangeCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <ControllTabSelect />
        </div>
        <div className="col-span-12">
          <RenderAsElementTab />
        </div>
      </div>
    </>
  )
}

export default Tabs