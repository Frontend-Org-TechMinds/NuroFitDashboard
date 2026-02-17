import BasicDialogCode from './Codes/BasicDropdownCode'
import { Card } from 'src/components/ui/card'

const BasicDropdown = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Dropdown</h4>
            <BasicDialogCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicDropdown
