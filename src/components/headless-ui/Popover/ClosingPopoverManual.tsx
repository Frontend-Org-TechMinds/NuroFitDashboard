import ClosingManuallyCode from "./Code/ClosingManuallyCode"
import { Card } from 'src/components/ui/card'


const ClosingPopoverManual = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Closing Popovers Manually</h4>
            <ClosingManuallyCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ClosingPopoverManual
