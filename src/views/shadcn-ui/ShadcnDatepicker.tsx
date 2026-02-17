
import BasicDatepicker from 'src/components/shadcn-ui/Datepicker/BasicDatepicker';
import BasicDatepickerCode from 'src/components/shadcn-ui/Datepicker/BasicDatepicker.tsx?raw';
import DateRangePicker from 'src/components/shadcn-ui/Datepicker/DateRangePicker';
import DateRangePickerCode from 'src/components/shadcn-ui/Datepicker/DateRangePicker.tsx?raw';
import CodeDialog from 'src/components/shared/CodeDialog';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';


const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Datepicker",
  },
];

const page = () => {

  return (
    <>
      <BreadcrumbComp title="Datepicker" items={BCrumb} />
      <div className="flex flex-col gap-7">

        <div>
          <BasicDatepicker />
          <CodeDialog>{BasicDatepickerCode}</CodeDialog>
        </div>
        <div>
          <DateRangePicker />
          <CodeDialog>{DateRangePickerCode}</CodeDialog>
        </div>
      </div>
    </>
  )
}

export default page