import { Button } from "src/components/ui/button";
import { Label } from "src/components/ui/label";
import { Input } from "src/components/ui/input";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "src/components/ui/tooltip";

import { IconCirclePlus, IconPackage, IconPencilMinus } from "@tabler/icons-react";
import OutlineCard from "src/components/shared/OutlineCard";

const BillsTabs = () => {
  return (
    <>
      <div className="flex justify-center">
        <div className="lg:w-3/4 w-full">
          <OutlineCard className="shadow-none">
            <h5 className="card-title">Billing Information</h5>

            <div className="grid grid-cols-12 gap-6">
              {/* Left side */}
              <div className="md:col-span-6 col-span-12">
                <div className="flex flex-col gap-3 mt-3">

                  {/* Business Name */}
                  <div>
                    <Label htmlFor="bnm" className="mb-2 block">
                      Business Name*
                    </Label>
                    <Input
                      id="bnm"
                      type="text"
                      placeholder="Visitors Analytics"
                      className="form-control"
                    />
                  </div>

                  {/* Business Address */}
                  <div>
                    <Label htmlFor="banm" className="mb-2 block">
                      Business Address*
                    </Label>
                    <Input id="banm" type="text" className="form-control" />
                  </div>

                  {/* First Name */}
                  <div>
                    <Label htmlFor="fnm" className="mb-2 block">
                      First Name*
                    </Label>
                    <Input id="fnm" type="text" className="form-control" />
                  </div>

                </div>
              </div>

              {/* Right side */}
              <div className="md:col-span-6 col-span-12">
                <div className="flex flex-col gap-3 mt-3">

                  {/* Business Sector */}
                  <div>
                    <Label htmlFor="bssector" className="mb-2 block">
                      Business Sector*
                    </Label>
                    <Input
                      id="bssector"
                      type="text"
                      placeholder="Arts, Media & Entertainment"
                      className="form-control"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <Label htmlFor="ct" className="mb-2 block">
                      Country*
                    </Label>
                    <Input
                      id="ct"
                      type="text"
                      placeholder="Romania"
                      className="form-control"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <Label htmlFor="lnm" className="mb-2 block">
                      Last Name*
                    </Label>
                    <Input id="lnm" type="text" className="form-control" />
                  </div>

                </div>
              </div>
            </div>
          </OutlineCard>

          {/* Current Plan Card */}
          <OutlineCard className="shadow-none mt-[30px]">
            <h5 className="card-title">
              Current Plan : <span className="text-success">Executive</span>
            </h5>
            <p className="card-subtitle -mt-1">
              Thanks for being a premium member and supporting our development.
            </p>

            <div className="flex items-center mt-6">
              <div className="flex gap-3.5">
                <div className="flex justify-center h-12 w-12 rounded-md bg-muted dark:bg-darkmuted items-center text-dark dark:text-white">
                  <IconPackage />
                </div>
                <div>
                  <p className="text-sm text-bodytext">Current Plan</p>
                  <h6 className="text-base">750.000 Monthly Visits</h6>
                </div>
              </div>

              <div className="ms-auto">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <IconCirclePlus
                      size={18}
                      className="text-dark dark:text-bodytext cursor-pointer"
                    />
                  </TooltipTrigger>
                  <TooltipContent>Add</TooltipContent>
                </Tooltip>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <Button>Change Plan</Button>
              <Button variant="destructive">Reset Plan</Button>
            </div>
          </OutlineCard>

          {/* Payment Method Card */}
          <OutlineCard className="shadow-none mt-[30px]">
            <h5 className="card-title">Payment Method</h5>
            <p className="card-subtitle -mt-1">On 26 December, 2023</p>

            <div className="flex items-center mt-6">
              <div className="flex gap-3.5">
                <div className="flex justify-center h-12 w-12 rounded-md bg-muted dark:bg-darkmuted items-center text-dark dark:text-white">
                  <IconPackage />
                </div>
                <div>
                  <h6 className="text-base">Visa</h6>
                  <p className="text-sm text-dark dark:text-bodytext">*****2102</p>
                </div>
              </div>

              <div className="ms-auto">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <IconPencilMinus
                      size={18}
                      className="text-dark dark:text-bodytext cursor-pointer"
                    />
                  </TooltipTrigger>
                  <TooltipContent>Edit</TooltipContent>
                </Tooltip>
              </div>
            </div>

            <p className="text-sm text-bodytext mt-3">
              If you updated your payment method, it will only be displayed here after your next billing cycle.
            </p>

            <Button variant="destructive" className="w-fit mt-2">
              Cancel Subscription
            </Button>
          </OutlineCard>
        </div>
      </div>

      {/* Bottom Save Buttons */}
      <div className="flex justify-end gap-3 pt-7">
        <Button>Save</Button>
        <Button variant="destructive">Cancel</Button>
      </div>
    </>
  );
};

export default BillsTabs;
