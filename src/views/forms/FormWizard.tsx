import EcommFormWizardCode from 'src/components/form-components/Form-Wizard/code/EcommFormWizardCode.tsx?raw';
import HealthCareFormWizardCode from 'src/components/form-components/Form-Wizard/code/HealthCareWizardFormCode.tsx?raw';
import EcommFormWizard from 'src/components/form-components/Form-Wizard/EcommFormWizard';
import HealthCareWizardForm from 'src/components/form-components/Form-Wizard/HealthCareWizardForm';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
    {
        to: '/',
        title: 'Home',
    },
    {
        title: 'Wizard',
    },
];

const FormWizard = () => {
    return (
        <>
            <BreadcrumbComp title="Wizard" items={BCrumb} />
            <div className="flex flex-col gap-6">
                <div>
                    <EcommFormWizard />
                    <CodeDialog>{EcommFormWizardCode}</CodeDialog>
                </div>
                <div>
                    <HealthCareWizardForm />
                    <CodeDialog>{HealthCareFormWizardCode}</CodeDialog>
                </div>
            </div>
        </>
    );
};

export default FormWizard;
