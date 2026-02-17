import EmployeeRepeaterFormCode from "./code/EmployeeRepeaterFormCode";
import { Card } from "src/components/ui/card";

function EmployeeRepeaterForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Registration Form</h4>
          <EmployeeRepeaterFormCode />
        </div>
      </div>
    </Card>
  );
}

export default EmployeeRepeaterForm;
