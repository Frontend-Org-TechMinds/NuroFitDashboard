import RegistrationFormCode from 'src/components/form-components/Form-Example/code/RegistrationFormCode.tsx?raw';
import StudentEnrollmentFormCode from 'src/components/form-components/Form-Example/code/StudentEnrollmentFormCode.tsx?raw';
import RegistrationForm from 'src/components/form-components/Form-Example/RegistrationForm';
import StudentEnrollmentForm from 'src/components/form-components/Form-Example/StudentEnrollmentForm';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
    {
        to: '/',
        title: 'Home',
    },
    {
        title: 'Form Examples',
    },
];

const FormExamples = () => {
    return (
        <>
            <BreadcrumbComp title="Form Examples" items={BCrumb} />
            <div className="flex flex-col gap-6">
                <div>
                    <RegistrationForm />
                    <CodeDialog>{RegistrationFormCode}</CodeDialog>
                </div>
                <div>
                    <StudentEnrollmentForm />
                    <CodeDialog>{StudentEnrollmentFormCode}</CodeDialog>
                </div>
            </div>
        </>
    );
};

export default FormExamples;
