import ClickTransitionCode from "./Codes/ClickTransitionCode"
import { Card } from 'src/components/ui/card'

const ClickTransition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Click To Transition</h4>
            <ClickTransitionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}
export default ClickTransition
