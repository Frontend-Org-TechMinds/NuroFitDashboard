import Inputlabel from './code/InputLabelCode'
import { Card } from 'src/components/ui/card'

const InputWithLabel = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Input With Label</h4>
          <Inputlabel />
        </div>
      </div>
    </Card>
  )
}

export default InputWithLabel
