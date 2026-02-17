import DisabledfieldsetCode from './Codes/DisableFieldsetCode'
import { Card } from 'src/components/ui/card'

const DisableFieldset = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Fieldset Form</h4>
          <DisabledfieldsetCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableFieldset
