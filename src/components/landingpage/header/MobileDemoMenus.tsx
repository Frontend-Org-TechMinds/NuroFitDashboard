import { Icon } from "@iconify/react";
import { demosMegamenu, appsMegamenu, FrontMenu } from "../Data";
import * as AppsData from "src/layouts/full/vertical/header/Data";
import { Link } from "react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "src/components/ui/accordion";
import { Button } from "src/components/ui/button";

const MobileDemosMenu = ({ onClose }: { onClose: () => void }) => {
  return (
    <>
      <Accordion type="single" collapsible className="shadow-none mt-4 divide-none">

        {/* =====================
            DEMOS MENU
        ====================== */}
        <AccordionItem value="demos">
          <AccordionTrigger className="py-3 px-0">Demos</AccordionTrigger>
          <AccordionContent className="px-0 py-3">
            <div className="p-0">
              <div className="mb-5">
                <h5 className="card-title">Different Demos</h5>
                <p>Included with the Package</p>
              </div>

              <div className="grid xl:grid-cols-5 grid-cols-1 gap-6">
                {demosMegamenu.map((item, index) => (
                  <div key={index}>
                    <div className="overflow-hidden border border-ld rounded-md relative flex justify-center items-center group">
                      <img src={item.img} alt="matdash" className="w-full" />

                      {item.link !== "" && (
                        <>
                          <Button
                            asChild
                            size="sm"
                            className="text-xs absolute left-0 right-0 flex justify-center items-center w-fit mx-auto invisible group-hover:visible z-[1]"
                          >
                            <Link to={item.link} onClick={onClose}>Live Preview</Link>
                          </Button>

                          <div className="absolute top-0 bottom-0 left-0 h-full w-full bg-blue-100 mix-blend-multiply invisible group-hover:visible"></div>
                        </>
                      )}
                    </div>

                    <h5 className="text-center p-3 text-sm font-semibold">{item.name}</h5>
                    {item.include === "Included With The package" && (
                      <p className="text-xs text-center text-bodytext">
                        Included With The package
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Different Apps Section */}
              <div className="mt-8">
                <h5 className="card-title mb-5">Different Apps</h5>
                <div className="grid xl:grid-cols-5 grid-cols-1 gap-6">
                  {appsMegamenu.map((item, index) => (
                    <div key={index}>
                      <div className="overflow-hidden border border-ld rounded-md relative flex justify-center items-center group">
                        <img src={item.img} alt="matdash" className="w-full" />

                        <Button
                          asChild
                          size="sm"
                          className="text-xs absolute left-0 right-0 flex justify-center items-center w-fit mx-auto invisible group-hover:visible z-[1]"
                        >
                          <Link to={item.link}>Live Preview</Link>
                        </Button>

                        <div className="absolute top-0 bottom-0 left-0 h-full w-full bg-blue-100 mix-blend-multiply invisible group-hover:visible"></div>
                      </div>

                      <h5 className="text-center p-3 text-sm font-semibold">
                        {item.name}
                      </h5>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* =====================
            FRONTEND PAGES MENU
        ====================== */}
        <AccordionItem value="frontend">
          <AccordionTrigger className="py-3 px-0">Frontend Pages</AccordionTrigger>
          <AccordionContent className="px-0 py-3">
            <div className="p-0">
              <div className="mb-5">
                <h5 className="card-title">Different Front Pages</h5>
                <p>Included with the Package</p>
              </div>

              <div className="grid xl:grid-cols-5 grid-cols-1 gap-6">
                {FrontMenu.map((item, index) => (
                  <div key={index}>
                    <div className="overflow-hidden border border-ld rounded-md relative flex justify-center items-center group">
                      <img src={item.img} alt="matdash" className="w-full" />

                      {item.link !== "" && (
                        <>
                          <Button
                            asChild
                            size="sm"
                            className="text-xs absolute left-0 right-0 flex justify-center items-center w-fit mx-auto invisible group-hover:visible z-[1]"
                          >
                            <Link to={item.link}>Live Preview</Link>
                          </Button>

                          <div className="absolute top-0 bottom-0 left-0 h-full w-full bg-blue-100 mix-blend-multiply invisible group-hover:visible"></div>
                        </>
                      )}
                    </div>

                    <h5 className="text-center p-3 text-sm font-semibold">
                      {item.name}
                    </h5>

                    {item.include === "Included With The package" && (
                      <p className="text-xs text-center text-bodytext">
                        Included With The package
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* =====================
            PAGES LIST
        ====================== */}
        <AccordionItem value="pages">
          <AccordionTrigger className="py-3 px-0">Pages</AccordionTrigger>
          <AccordionContent className="px-0 py-3">
            <div className="grid grid-cols-12 gap-3 w-full">
              {AppsData.appsLink.map((links, index) => (
                <div className="col-span-12 xl:col-span-6" key={index}>
                  <Link
                    to={links.href}
                    className="flex gap-3 hover:text-primary group items-center"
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
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </>
  );
};

export default MobileDemosMenu;
