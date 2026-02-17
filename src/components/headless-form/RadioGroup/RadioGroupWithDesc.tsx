import RadioGroupWithdescCode from './Codes/RadioGroupWithDescCode'
import { Card } from 'src/components/ui/card'

const RadioGroupWithDesc = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Description</h4>
          <RadioGroupWithdescCode />
        </div>
      </div>
    </Card>
  )
}

export default RadioGroupWithDesc
