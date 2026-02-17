import DisableSwitchCode from './Codes/DisableSwitchesCode'
import { Card } from 'src/components/ui/card'

const DisabledSwitches = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabled Switches</h4>
          <DisableSwitchCode />
        </div>
      </div>
    </Card>
  )
}

export default DisabledSwitches
