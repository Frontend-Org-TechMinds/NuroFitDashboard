import DisableselectCode from './Code/DisableSelectCode'
import { Card } from 'src/components/ui/card'

const DisabledSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabeld Select</h4>
          <DisableselectCode />
        </div>
      </div>
    </Card>
  )
}

export default DisabledSelect
