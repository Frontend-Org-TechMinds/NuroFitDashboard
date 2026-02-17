import FramerPopoverCode from "./Code/FramerPopoverCode"
import { Card } from 'src/components/ui/card'

const FramerMotionPopover = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Framer Motion Popover</h4>
            <FramerPopoverCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default FramerMotionPopover
