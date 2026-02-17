import BasicPopoverCode from "./Code/BasicPopoverCode"
import { Card } from 'src/components/ui/card'

const BasicPopover = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Popover</h4>
            <BasicPopoverCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicPopover
