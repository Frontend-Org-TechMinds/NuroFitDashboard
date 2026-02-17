import WithLabelCode from './Code/WithLabelCode'
import { Card } from 'src/components/ui/card'

const WithLabelTextarea = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Label With Textarea</h4>
          <WithLabelCode />
        </div>
      </div>
    </Card>
  )
}

export default WithLabelTextarea
