import { Card } from "src/components/ui/card";
import DailyActivityRepeaterFormCode from "./code/DailyActivityRepeaterFormCode";

function DailyActivityRepeaterForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>DailyActivityRepeater Form</h4>
          <DailyActivityRepeaterFormCode />
        </div>
      </div>
    </Card>
  );
}

export default DailyActivityRepeaterForm;
