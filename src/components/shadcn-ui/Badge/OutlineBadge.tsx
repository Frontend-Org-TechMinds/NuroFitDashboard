import Outlinebadge from './code/OutlineBadgeCode'
import { Card } from 'src/components/ui/card'

const OutlineBadge = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Outline Badge</h4>
            <Outlinebadge />
          </div>
        </div>
      </Card>
    </>
  )
}

export default OutlineBadge
