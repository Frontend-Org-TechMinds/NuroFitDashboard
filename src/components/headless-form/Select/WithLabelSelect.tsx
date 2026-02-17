import WithLabelselectCode from './Code/WithLabelSelectCode'
import { Card } from 'src/components/ui/card'

const WithLabelSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Label Select</h4>
          <WithLabelselectCode />
        </div>
      </div>
    </Card>
  )
}

export default WithLabelSelect
