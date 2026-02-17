import RegistrationFormCode from "./code/RegistrationFormCode";
import { Card } from 'src/components/ui/card'

function RegistrationForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Registration Form</h4>
          <RegistrationFormCode />
        </div>
      </div>
    </Card>
  );
}

export default RegistrationForm;
