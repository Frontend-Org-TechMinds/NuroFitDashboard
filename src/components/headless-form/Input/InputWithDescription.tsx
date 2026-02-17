import InputWithdescriptionCode from './Codes/InputWithDescriptionCode'
import { Card } from 'src/components/ui/card'

const InputWithDescription = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Input With Description</h4>
          <InputWithdescriptionCode />
        </div>
      </div>
    </Card>
  )
}

export default InputWithDescription
