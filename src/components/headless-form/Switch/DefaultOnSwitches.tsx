import DefaultOnCode from './Codes/DefaultOnSwitchCode'
import { Card } from 'src/components/ui/card'

const DEfaultOnSwitches = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Default On Switches</h4>
          <DefaultOnCode />
        </div>
      </div>
    </Card>
  )
}

export default DEfaultOnSwitches
