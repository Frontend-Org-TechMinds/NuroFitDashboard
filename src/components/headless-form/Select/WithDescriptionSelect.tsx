import WithDescriptionselectCode from './Code/WithDescriptionSelectCode'
import { Card } from 'src/components/ui/card'

const WithDescriptionSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Descrioption Select</h4>
          <WithDescriptionselectCode />
        </div>
      </div>
    </Card>
  )
}

export default WithDescriptionSelect
