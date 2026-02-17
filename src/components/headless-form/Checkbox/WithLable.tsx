import WithlabelCode from './Codes/WithLabelCode'
import { Card } from 'src/components/ui/card'

const WithLable = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Checkbox Label</h4>
          <WithlabelCode />
        </div>
      </div>
    </Card>
  )
}

export default WithLable
