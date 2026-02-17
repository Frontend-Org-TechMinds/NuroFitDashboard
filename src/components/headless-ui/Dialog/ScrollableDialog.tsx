import ScrollableDialogCode from './Code/ScrollableDialogCode'
import { Card } from 'src/components/ui/card'

const ScrollableDialog = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Scrollable Dialog</h4>
            <ScrollableDialogCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ScrollableDialog
