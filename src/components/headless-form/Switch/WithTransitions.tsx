import WithTransitionCode from './Codes/WithTransitionCode'
import { Card } from 'src/components/ui/card'

const WithTransitionsSwitch = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Adding Transitions</h4>
          <WithTransitionCode />
        </div>
      </div>
    </Card>
  )
}

export default WithTransitionsSwitch
