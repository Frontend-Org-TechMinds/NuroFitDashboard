import ComboWithLableCode from './Codes/ComboWithLableCode'
import { Card } from 'src/components/ui/card'

const WithLabel = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Label</h4>
          <ComboWithLableCode />
        </div>
      </div>
    </Card>
  )
}

export default WithLabel
