import DisabledRadiogroupCode from './Codes/DisabledRadioGroupCode'
import { Card } from 'src/components/ui/card'

const DisabledRadioGroup = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabled Radio Group</h4>
          <DisabledRadiogroupCode />
        </div>
      </div>
    </Card>
  )
}

export default DisabledRadioGroup
