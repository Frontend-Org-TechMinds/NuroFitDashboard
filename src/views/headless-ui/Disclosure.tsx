import BasicDisclosureCode from "src/components/headless-ui/Disclosure/Code/BasicDisclosureCode.tsx?raw";
import ClosingDisclosureCode from "src/components/headless-ui/Disclosure/Code/ClosingDisclosureCode.tsx?raw";
import FramerMotionCode from "src/components/headless-ui/Disclosure/Code/FramerMotionCode.tsx?raw";
import RenderDiclosureCode from "src/components/headless-ui/Disclosure/Code/RenderDiclosureCode.tsx?raw";
import TransitionCode from "src/components/headless-ui/Disclosure/Code/TransitionCode.tsx?raw";
import CodeDialog from "src/components/shared/CodeDialog";
import BasicDisclosure from "src/components/headless-ui/Disclosure/BasicDisclosure";
import DisclosureManually from "src/components/headless-ui/Disclosure/DisclosureManually";
import FramerDiclosure from "src/components/headless-ui/Disclosure/FramerDiclosure";
import RenderingDisclosure from "src/components/headless-ui/Disclosure/RenderingDisclosure";
import TransitionDisclosure from "src/components/headless-ui/Disclosure/TransitionDisclosure";
import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Disclosure",
  },
];

const Disclosure = () => {
  return (
    <>
      <BreadcrumbComp title="Disclosure" items={BCrumb} />
      <div className="grid grid-cols-12 gap-7">
        <div className="col-span-12">
          <BasicDisclosure />
          <CodeDialog>{BasicDisclosureCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <TransitionDisclosure />
          <CodeDialog>{TransitionCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <DisclosureManually />
          <CodeDialog>{ClosingDisclosureCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <RenderingDisclosure />
          <CodeDialog>{RenderDiclosureCode}</CodeDialog>
        </div>
        <div className="col-span-12">
          <FramerDiclosure />
          <CodeDialog>{FramerMotionCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default Disclosure