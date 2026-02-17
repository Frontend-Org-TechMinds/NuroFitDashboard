import Scrollableselect from './code/ScrollableSelectCode'
import { Card } from 'src/components/ui/card'

const ScrollableSelect = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Scrollable</h4>
          <Scrollableselect />
        </div>
      </div>
    </Card>
  )
}

export default ScrollableSelect
