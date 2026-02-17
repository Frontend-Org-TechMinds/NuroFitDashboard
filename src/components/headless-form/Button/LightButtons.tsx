
import LightbuttonsCode from './Codes/LightButtonsCode'
import { Card } from 'src/components/ui/card'

const LightButtons = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Light Buttons</h4>
          <LightbuttonsCode />
        </div>
      </div>
    </Card>
  )
}

export default LightButtons
