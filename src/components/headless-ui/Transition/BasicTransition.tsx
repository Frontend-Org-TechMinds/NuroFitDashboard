import BasicTransactionCode from './Codes/BasicTransactionCode'
import { Card } from 'src/components/ui/card'

const BasicTransition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Transition</h4>
            <BasicTransactionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicTransition
