import BreadcrumbComp from "src/layouts/full/shared/breadcrumb/BreadcrumbComp";
import BasicButton from 'src/components/shadcn-ui/Button/BasicButton';
import BasicButtonCode from 'src/components/shadcn-ui/Button/BasicButton.tsx?raw';
import OutlineButton from 'src/components/shadcn-ui/Button/OutlineButton';
import OutlineButtonCode from 'src/components/shadcn-ui/Button/OutlineButton.tsx?raw';
import GhostButton from 'src/components/shadcn-ui/Button/GhostButton';
import GhostButtonCode from 'src/components/shadcn-ui/Button/GhostButton.tsx?raw';
import ButtonWithIcon from 'src/components/shadcn-ui/Button/ButtonWithIcon';
import ButtonWithIconCode from 'src/components/shadcn-ui/Button/ButtonWithIcon.tsx?raw';
import LoadingButton from 'src/components/shadcn-ui/Button/LoadingButton';
import LoadingButtonCode from 'src/components/shadcn-ui/Button/LoadingButton.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Button",
  },
];

const ShadcnButton = () => {
  return (
    <>
      <BreadcrumbComp title="Button" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicButton />
          <CodeDialog>{BasicButtonCode}</CodeDialog>
        </div>
        <div>
          <OutlineButton />
          <CodeDialog>{OutlineButtonCode}</CodeDialog>
        </div>
        <div>
          <GhostButton />
          <CodeDialog>{GhostButtonCode}</CodeDialog>
        </div>
        <div>
          <ButtonWithIcon />
          <CodeDialog>{ButtonWithIconCode}</CodeDialog>
        </div>
        <div>
          <LoadingButton />
          <CodeDialog>{LoadingButtonCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default ShadcnButton