import WithLabelswitchCode from './Codes/WithLabelSwitchCode'
import { Card } from 'src/components/ui/card'

const WithLabelSwitch = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Adding a Label</h4>
          <WithLabelswitchCode />
        </div>
      </div>
    </Card>
  )
}

export default WithLabelSwitch
