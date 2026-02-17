import BasicButtonsCode from "./Codes/BasicButtonsCode"
import { Card } from 'src/components/ui/card'

const BasicButtons = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Buttons</h4>
            <BasicButtonsCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicButtons
