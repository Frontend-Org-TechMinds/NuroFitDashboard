import PopoverPositionCode from "./Code/PopoverPositionCode"
import { Card } from 'src/components/ui/card'

const PopoverPositioning = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Popover Positioning</h4>
            <PopoverPositionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PopoverPositioning
