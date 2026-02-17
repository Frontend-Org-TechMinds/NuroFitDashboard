import { Card } from 'src/components/ui/card'
import DropdownPositionCode from './Codes/DropdownPositionCode'

const DropDownPosition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Position</h4>
            <DropdownPositionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DropDownPosition
