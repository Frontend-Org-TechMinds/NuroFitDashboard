
import BasicAvatar from 'src/components/shadcn-ui/Avatar/BasicAvatar';
import BasicAvatarCode from 'src/components/shadcn-ui/Avatar/BasicAvatar.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Avatar",
  },
];

const page = () => {
  return (
    <>
      <BreadcrumbComp title="Avatar" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <BasicAvatar />
          <CodeDialog>{BasicAvatarCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page