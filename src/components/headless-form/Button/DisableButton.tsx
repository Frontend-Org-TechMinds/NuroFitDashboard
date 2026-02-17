import DisableButtonsCode from "./Codes/DisableButtonsCode"
import { Card } from 'src/components/ui/card'

const DisableButton = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Buttons</h4>
          <DisableButtonsCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableButton
