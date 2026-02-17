import { useState } from "react";
import { Icon } from "@iconify/react";
import mainbanner from "/src/assets/images/front-pages/background/feature-image.png";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "src/components/ui/accordion";
import { Separator } from "src/components/ui/separator";
import { Button } from "src/components/ui/button";


const FeatureTabs = () => {
  const [activeTab, setActiveTab] = useState("Team Scheduling");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const Tab1 = [
    { title: "Combine teammate schedules", desc: "Factor in availability for required attendees, and skip checking for conflicts for optional attendees." },
    { title: "Factor in outside colleagues", desc: "Factor in availability for required attendees, and skip checking for conflicts for optional attendees." },
    { title: "Round robin pooling", desc: "Factor in availability for required attendees, and skip checking for conflicts for optional attendees." },
  ];

  const Tab2 = [...Tab1];
  const Tab3 = [...Tab1];
  const Tab4 = [...Tab1];

  return (
    <div className="bg-lightgray dark:bg-darkgray lg:py-24 py-12">
      <div className="container-1218 mx-auto">
        
        {/* Tabs */}
        <div className="overflow-x-auto">
          <div className="flex shrink-0 gap-4 md:pb-14 pb-8">
            {["Team Scheduling", "Payments", "Embedding", "Workflows"].map(
              (tab) => (
                <div
                  key={tab}
                  onClick={() => handleTabClick(tab)}
                  className={`py-4 px-6 whitespace-nowrap w-full rounded-tw cursor-pointer text-dark text-base font-semibold text-center flex gap-2 justify-center items-center shadow-elevation2 ${
                    activeTab === tab
                      ? "text-white bg-primary dark:bg-primary shadow-elevation3 hover:bg-primaryemphasis dark:hover:bg-primaryemphasis"
                      : "dark:text-white bg-white dark:bg-dark md:hover:bg-lightprimary md:dark:hover:bg-lightprimary md:hover:text-primary"
                  }`}
                >
                  <Icon
                    icon={
                      tab === "Team Scheduling"
                        ? "material-symbols:groups-outline-rounded"
                        : tab === "Payments"
                        ? "material-symbols:account-balance-outline"
                        : tab === "Embedding"
                        ? "material-symbols-light:photo-frame-outline-sharp"
                        : "material-symbols:widgets-outline-rounded"
                    }
                    height={22}
                  />
                  {tab}
                </div>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-7 flex items-center">
          <div className="lg:col-span-6 col-span-12">
            <img src={mainbanner} className="w-full" alt="banner" />
          </div>

          <div className="lg:col-span-6 col-span-12 lg:ps-7">
            
            {/* Team Scheduling */}
            {activeTab === "Team Scheduling" && (
              <>
                <h2 className="sm:text-44 text-3xl font-bold leading-12! text-darklink dark:text-white pb-6">
                  Protect your focus
                </h2>

                <Accordion type="single" collapsible className="shadow-none divide-y-0">
                  {Tab1.map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger className="px-0 text-base font-semibold text-ld py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pt-0">
                        <p className="text-base text-ld opacity-80 leading-7">
                          {item.desc}
                        </p>
                      </AccordionContent>
                      <Separator className="my-0" />
                    </AccordionItem>
                  ))}
                </Accordion>

                <Button className="font-bold mt-6">Learn More</Button>
              </>
            )}

            {/* Payments */}
            {activeTab === "Payments" && (
              <>
                <h2 className="sm:text-44 text-3xl font-bold !leading-[48px] text-darklink dark:text-white pb-6">
                  Protect your focus.
                </h2>

                <Accordion type="single" collapsible>
                  {Tab2.map((item, i) => (
                    <AccordionItem key={i} value={`item2-${i}`}>
                      <AccordionTrigger className="px-0 text-base font-semibold text-ld py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pt-0">
                        <p className="text-base text-ld opacity-80 leading-7">
                          {item.desc}
                        </p>
                      </AccordionContent>
                      <Separator className="my-0" />
                    </AccordionItem>
                  ))}
                </Accordion>

                <Button className="font-bold mt-6">Learn More</Button>
              </>
            )}

            {/* Embedding */}
            {activeTab === "Embedding" && (
              <>
                <h2 className="sm:text-44 text-3xl font-bold !leading-[48px] text-darklink dark:text-white pb-6">
                  Protect your focus.
                </h2>

                <Accordion type="single" collapsible>
                  {Tab3.map((item, i) => (
                    <AccordionItem key={i} value={`item3-${i}`}>
                      <AccordionTrigger className="px-0 text-base font-semibold text-ld py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pt-0">
                        <p className="text-base text-ld opacity-80 leading-7">
                          {item.desc}
                        </p>
                      </AccordionContent>
                      <Separator className="my-0" />
                    </AccordionItem>
                  ))}
                </Accordion>

                <Button className="font-bold mt-6">Learn More</Button>
              </>
            )}

            {/* Workflows */}
            {activeTab === "Workflows" && (
              <>
                <h2 className="sm:text-44 text-3xl font-bold !leading-[48px] text-darklink dark:text-white pb-6">
                  Protect your focus.
                </h2>

                <Accordion type="single" collapsible>
                  {Tab4.map((item, i) => (
                    <AccordionItem key={i} value={`item4-${i}`}>
                      <AccordionTrigger className="px-0 text-base font-semibold text-ld py-5">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="px-0 pt-0">
                        <p className="text-base text-ld opacity-80 leading-7">
                          {item.desc}
                        </p>
                      </AccordionContent>
                      <Separator className="my-0" />
                    </AccordionItem>
                  ))}
                </Accordion>

                <Button className="font-bold mt-6">Learn More</Button>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureTabs;
