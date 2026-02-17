import DisableOutlineBtnCode from './Codes/DisableOutlineBtnCode'
import { Card } from 'src/components/ui/card'

const DisableOutlineButtons = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Outlined Buttons</h4>
          <DisableOutlineBtnCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableOutlineButtons
