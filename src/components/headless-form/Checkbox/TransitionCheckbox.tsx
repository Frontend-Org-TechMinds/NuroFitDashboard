import TransitioncheckCode from './Codes/TransitionCheckCode'
import { Card } from 'src/components/ui/card'

const TransitionCheckbox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Transitions Checkbox</h4>
          <TransitioncheckCode />
        </div>
      </div>
    </Card>
  )
}

export default TransitionCheckbox
