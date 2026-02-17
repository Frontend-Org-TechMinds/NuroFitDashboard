import { Card } from 'src/components/ui/card'
import Disabledcheck from './code/DisabledCheckCode'

const DisabledCehckboxes = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disables</h4>
          <Disabledcheck />
        </div>
      </div>
    </Card>
  )
}

export default DisabledCehckboxes
