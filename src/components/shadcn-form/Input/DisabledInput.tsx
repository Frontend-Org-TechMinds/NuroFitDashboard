import DisableInputWithbutton from './code/DisableInputWithButtonCode'
import { Card } from 'src/components/ui/card'

const DisabledInput = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Input</h4>
          <DisableInputWithbutton />
        </div>
      </div>
    </Card>
  )
}

export default DisabledInput
