import { Card } from "src/components/ui/card";
import HealthCareWizardFormCode from "./code/HealthCareWizardFormCode";

function HealthCareWizardForm() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Healthcare Wizard Form</h4>
          <HealthCareWizardFormCode />
        </div>
      </div>
    </Card>
  );
}

export default HealthCareWizardForm;
