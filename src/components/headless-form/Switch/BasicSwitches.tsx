import BasicSwitchCode from './Codes/BasicSwitchCode'
import { Card } from 'src/components/ui/card'

const BasicSwitches = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Switches</h4>
          <BasicSwitchCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicSwitches
