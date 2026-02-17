import EcommRepeaterFormCode from "./code/EcommRepeaterFormCode";
import { Card } from "src/components/ui/card";

function EcommRepeaterForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>EcommRepeater Form</h4>
          <EcommRepeaterFormCode />
        </div>
      </div>
    </Card>
  );
}

export default EcommRepeaterForm;
