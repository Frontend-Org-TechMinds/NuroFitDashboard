import Defaultbadge from './code/DefaultBadgeCode'
import { Card } from 'src/components/ui/card'

const DefaultBadge = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Default Badge</h4>
            <Defaultbadge />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DefaultBadge
