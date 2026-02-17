import GroupItemCode from "./Codes/GroupItemCode"
import { Card } from 'src/components/ui/card'

const GroupingItems = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Grouping Items</h4>
            <GroupItemCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default GroupingItems
