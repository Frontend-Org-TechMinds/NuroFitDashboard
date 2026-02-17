import FramerMotionDialogCode from "./Code/FramerMotionDialogCode"
import { Card } from 'src/components/ui/card'

const FramerAnimationDialog = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Framer Motion Dialog</h4>
            <FramerMotionDialogCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default FramerAnimationDialog
