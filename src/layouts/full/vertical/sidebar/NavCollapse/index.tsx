import React, { Activity, useEffect, useState } from 'react';
import { ChildItem } from '../Sidebaritems';
import NavItems from '../NavItems';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { Icon } from '@iconify/react';
import { HiOutlineChevronDown } from 'react-icons/hi';
import { twMerge } from 'tailwind-merge';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "src/components/ui/collapsible";

interface NavCollapseProps {
  item: ChildItem;
}

const NavCollapse: React.FC<NavCollapseProps> = ({ item }: any) => {
  const location = useLocation();
  const pathname = location.pathname;

  // Determine if any child matches the current path
  const activeDD = item.children.find((t: { url: string }) => t.url === pathname);
  const { t } = useTranslation();

  useEffect(() => {
    const activeDD = item.children.find(
      (t: { url: string }) => t.url === pathname
    );
    if (activeDD) setOpen(true);
  }, [pathname, item.children]);

  const [open, setOpen] = useState(!!activeDD);

  return (
    <>
      <Collapsible open={open} onOpenChange={setOpen} className="flex flex-col">
        <CollapsibleTrigger asChild aria-controls={`nav-collapse-${item.name}`}>
          <button
            type="button"
            className={twMerge(
              "flex w-full items-center justify-between gap-3 rounded-md p-3 mb-0.5 text-start truncate cursor-pointer  !leading-normal  text-ld   font-normal ollapse-menu transition-all duration-200 ease-in-out hover:translate-x-1",
              "hover:bg-lightprimary dark:hover:bg-darkprimary",
              "hover:text-primary dark:hover:text-primary"
            )}
          >
            <div className="flex items-center gap-3">
              {item.icon && (
                <Icon
                  icon={item.icon}
                  height={21}
                  className="transition-colors duration-200 hover:text-primary dark:hover:text-primary"
                />
              )}
              <span className="hover:text-primary dark:hover:text-primary">
                {t(item.name)}
              </span>
            </div>

            <HiOutlineChevronDown
              aria-hidden
              className={twMerge(
                "transition-transform duration-200",
                open ? "rotate-180" : "rotate-0",
                "hover:text-primary dark:hover:text-primary"
              )}
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent className="flex flex-col pb-2 pl-1">
          <Activity mode={open ? "visible" : "hidden"}>
            {item.children?.map((child: any) =>
              child.children ? (
                <NavCollapse key={child.id} item={child} />
              ) : (
                <NavItems key={child.id} item={child} isInsideCollapse />
              )
            )}
          </Activity>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
};

export default NavCollapse;
