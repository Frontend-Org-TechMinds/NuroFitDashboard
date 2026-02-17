import DisabledCode from './Codes/DisabledCode'
import { Card } from 'src/components/ui/card'

const DisableCombo = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabled</h4>
          <DisabledCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableCombo
