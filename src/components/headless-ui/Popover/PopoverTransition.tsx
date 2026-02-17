import PopoverTransitionCode from "./Code/PopoverTransitionCode"
import { Card } from 'src/components/ui/card'

const PopoverTransition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Popover Transitions</h4>
            <PopoverTransitionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PopoverTransition
