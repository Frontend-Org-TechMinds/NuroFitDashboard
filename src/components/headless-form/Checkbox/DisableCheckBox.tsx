import DisableCheckCode from './Codes/DisableCheckCode'
import { Card } from 'src/components/ui/card'

const DisableCheckBox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Checkbox</h4>
          <DisableCheckCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableCheckBox
