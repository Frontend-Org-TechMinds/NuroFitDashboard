import Defaultselect from './code/DefaultSelectCode'
import { Card } from 'src/components/ui/card'

const DefaultSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Default Select</h4>
          <Defaultselect />
        </div>
      </div>
    </Card>
  )
}

export default DefaultSelect
