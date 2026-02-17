
import Simpleinput from './code/SimpleInputCode'
import { Card } from 'src/components/ui/card'

const SimpleInput = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>General Input</h4>
          <Simpleinput />
        </div>
      </div>
    </Card>
  )
}

export default SimpleInput
