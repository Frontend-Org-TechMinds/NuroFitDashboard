import { Card } from "src/components/ui/card";
import CourseRepeaterFormCode from "./code/CourseRepeaterFormCode";

function CourseRepeaterForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>CourseRepeater Form </h4>
          <CourseRepeaterFormCode />
        </div>
      </div>
    </Card>
  );
}

export default CourseRepeaterForm;
