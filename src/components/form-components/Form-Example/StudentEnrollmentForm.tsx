
import StudentEnrollmentFormCode from "./code/StudentEnrollmentFormCode";
import { Card } from "src/components/ui/card";

function StudentEnrollmentForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Registration Form</h4>
          <StudentEnrollmentFormCode />
        </div>
      </div>
    </Card>
  );
}

export default StudentEnrollmentForm;
