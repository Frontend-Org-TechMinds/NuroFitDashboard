import { Card } from "src/components/ui/card";
import BasicButtonCode from "./code/BasicButtonCode";

export default function BasicButton() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Button</h4>
          <BasicButtonCode />
        </div>
      </div>
    </Card>
  );
}
