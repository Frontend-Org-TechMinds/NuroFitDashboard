import GroupingPopoverCode from "./Code/GroupingPopoverCode"
import { Card } from 'src/components/ui/card'

const GroupingPopover = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Grouping Related Popover</h4>
            <GroupingPopoverCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default GroupingPopover
