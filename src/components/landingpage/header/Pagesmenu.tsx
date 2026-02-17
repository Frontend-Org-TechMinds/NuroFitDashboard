

import { useState } from "react";
import { Icon } from "@iconify/react";
import * as AppsData from "../../../layouts/full/vertical/header/Data.ts";
import { IconChevronDown } from "@tabler/icons-react";
import { Link } from "react-router";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "src/components/ui/dropdown-menu";

import MegamenuImg from "/src/assets/images/backgrounds/mega-dd-bg.jpg";

const PagesMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative group/menu"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <DropdownMenu open={open} onOpenChange={setOpen}>
        {/* ---------- TRIGGER ---------- */}
        <DropdownMenuTrigger asChild>
          <div className="relative cursor-pointer">
            <span className="py-3 px-4 text-base text-ld hover:text-primary hover:bg-lightprimary rounded-md flex justify-center items-center group-hover/menu:bg-lightprimary group-hover/menu:text-primary">
              Pages <IconChevronDown className="ms-1" size={15} />
            </span>
          </div>
        </DropdownMenuTrigger>

        {/* ---------- CUSTOM MEGA MENU PANEL ---------- */}
        <DropdownMenuContent
          align="center"
          className="w-[900px] p-0 rounded-sm border-none shadow-lg"
        >
          <div className="grid grid-cols-12 w-full bg-white dark:bg-black">
            {/* LEFT SECTION */}
            <div className="xl:col-span-8 col-span-12 flex items-stretch p-6">
              <div className="grid grid-cols-12 gap-3 w-full">
                {AppsData.appsLink.map((links, index) => (
                  <div className="col-span-12 xl:col-span-6" key={index}>
                    <Link
                      to={links.href}
                      className="flex gap-3 hover:text-primary group relative items-center"
                    >
                      <span
                        className={`h-12 w-12 flex justify-center items-center rounded-tw ${links.iconbg}`}
                      >
                        <Icon
                          icon={links.icon}
                          height={24}
                          className={`${links.iconcolor}`}
                        />
                      </span>
                      <div>
                        <h6 className="font-semibold text-15 text-ld group-hover:text-primary">
                          {links.title}
                        </h6>
                        <p className="text-13 text-bodytext">{links.subtext}</p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE SECTION */}
            <div className="xl:col-span-4 col-span-12 h-[300px]">
              <img src={MegamenuImg} alt="image" className="h-full w-full object-cover" />
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default PagesMenu;
