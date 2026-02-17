import DefaultBadge from 'src/components/shadcn-ui/Badge/DefaultBadge';
import DefaultBadgeCode from 'src/components/shadcn-ui/Badge/DefaultBadge.tsx?raw';
import OutlineBadge from 'src/components/shadcn-ui/Badge/OutlineBadge';
import OutlineBadgeCode from 'src/components/shadcn-ui/Badge/OutlineBadge.tsx?raw';
import LinkBadge from 'src/components/shadcn-ui/Badge/LinkBadge';
import LinkBadgeCode from 'src/components/shadcn-ui/Badge/LinkBadge.tsx?raw';
import BadgeWithIconText from 'src/components/shadcn-ui/Badge/BadgeWithIconText';
import BadgeWithIconTextCode from 'src/components/shadcn-ui/Badge/BadgeWithIconText.tsx?raw';
import Iconbadge from 'src/components/shadcn-ui/Badge/IconBadge';
import IconBadgeCode from 'src/components/shadcn-ui/Badge/IconBadge.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Badge',
  },
];

const ShadcnBadge = () => {
  return (
    <>
      <BreadcrumbComp title="Badges" items={BCrumb} />
      <div className="flex flex-col gap-7">
        {/* Basic */}
        <div>
          <DefaultBadge />
          <CodeDialog>{DefaultBadgeCode}</CodeDialog>
        </div>
        <div>
          <OutlineBadge />
          <CodeDialog>{OutlineBadgeCode}</CodeDialog>
        </div>
        <div>
          <LinkBadge />
          <CodeDialog>{LinkBadgeCode}</CodeDialog>
        </div>
        <div>
          <BadgeWithIconText />
          <CodeDialog>{BadgeWithIconTextCode}</CodeDialog>
        </div>
        <div className="">
          <Iconbadge />
          <CodeDialog>{IconBadgeCode}</CodeDialog>
        </div>
      </div>
    </>
  );
};

export default ShadcnBadge;
