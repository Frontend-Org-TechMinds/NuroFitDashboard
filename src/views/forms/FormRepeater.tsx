import CourseRepeaterFormCode from 'src/components/form-components/Form-Repeater/code/CourseRepeaterFormCode.tsx?raw';
import DailyActivityRepeaterFormCode from 'src/components/form-components/Form-Repeater/code/DailyActivityRepeaterFormCode.tsx?raw';
import EcommRepeaterFormCode from 'src/components/form-components/Form-Repeater/code/EcommRepeaterFormCode.tsx?raw';
import EmployeeRepeaterFormCode from 'src/components/form-components/Form-Repeater/code/EmployeeRepeaterFormCode.tsx?raw';
import CourseRepeaterForm from 'src/components/form-components/Form-Repeater/CourseRepeaterForm';
import DailyActivityRepeaterForm from 'src/components/form-components/Form-Repeater/DailyActivityRepeaterForm';
import EcommRepeaterForm from 'src/components/form-components/Form-Repeater/EcommRepeaterForm';
import EmployeeRepeaterForm from 'src/components/form-components/Form-Repeater/EmployeeRepeaterForm';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';

const BCrumb = [
    {
        to: '/',
        title: 'Home',
    },
    {
        title: 'Repeater',
    },
];

const FormRepeater = () => {
    return (
        <>
            <BreadcrumbComp title="Repeater" items={BCrumb} />
            <div className="flex flex-col gap-6">
                <div>
                    <EcommRepeaterForm />
                    <CodeDialog>{EcommRepeaterFormCode}</CodeDialog>
                </div>
                <div>
                    <CourseRepeaterForm />
                    <CodeDialog>{CourseRepeaterFormCode}</CodeDialog>
                </div>
                <div>
                    <EmployeeRepeaterForm />
                    <CodeDialog>{EmployeeRepeaterFormCode}</CodeDialog>
                </div>
                <div>
                    <DailyActivityRepeaterForm />
                    <CodeDialog>{DailyActivityRepeaterFormCode}</CodeDialog>
                </div>
            </div>
        </>
    );
};

export default FormRepeater;
