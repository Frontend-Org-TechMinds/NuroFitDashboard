import { Card } from "src/components/ui/card";
import EcommFormWizardCode from "./code/EcommFormWizardCode";

function EcommFormWizard() {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Ecomm Form Wizard</h4>
          <EcommFormWizardCode />
        </div>
      </div>
    </Card>
  );
}

export default EcommFormWizard;
