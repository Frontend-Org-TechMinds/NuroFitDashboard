import { Card } from 'src/components/ui/card'
import BasicDialodCode from './Code/BasicDialodCode'

const BasicDialog = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Rounded Inputs form</h4>
            <BasicDialodCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicDialog
