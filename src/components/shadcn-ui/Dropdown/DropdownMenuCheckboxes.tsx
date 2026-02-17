import DropdownMenucheckboxes from './code/DropdownMenuCheckboxesCode'
import { Card } from 'src/components/ui/card'

export function DropdownMenuCheckboxes() {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dropdown With Checkbox</h4>
            <DropdownMenucheckboxes />
          </div>
        </div>
      </Card>
    </>
  )
}
