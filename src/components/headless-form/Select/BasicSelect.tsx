import BasicselectCode from './Code/BasicSelectCode'
import { Card } from 'src/components/ui/card'

const BasicSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Select</h4>
          <BasicselectCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicSelect
