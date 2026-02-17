
import { Progress } from "src/components/ui/progress";
import CardBox from "../../shared/CardBox";
import { Icon } from "@iconify/react";

const NewCustomers = () => {
  return (
    <>
      <CardBox>
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 shrink-0 flex items-center justify-center bg-lightsecondary rounded-tw">
            <Icon
              icon="solar:football-outline"
              className="text-secondary"
              height={24}
            />
          </span>
          <span className="font-medium text-base text-ld">New Customers</span>
        </div>
        <div className="flex justify-between items-center mt-11">
          <span className="text-ld text-15 font-medium">New goals</span>
          <span className="text-ld text-15 font-medium">83%</span>
        </div>
        <Progress
          value={45}
          variant={"secondary"}
          className="mt-2"
        />
      </CardBox>
    </>
  );
};

export default NewCustomers;
