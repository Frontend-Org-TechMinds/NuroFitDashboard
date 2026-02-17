import DisableItemCode from "./Codes/DisableItemCode"
import { Card } from 'src/components/ui/card'

const DisablingItem = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Disable Items</h4>
            <DisableItemCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DisablingItem
