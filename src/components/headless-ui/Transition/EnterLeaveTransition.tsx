import EnterLeaveTransitionCode from "./Codes/EnterLeaveTransitionCode"
import { Card } from 'src/components/ui/card'


const EnterLeaveTransition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Different Transition</h4>
            <EnterLeaveTransitionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default EnterLeaveTransition
