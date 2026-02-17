import DropdwonWidthCode from './Codes/DropdwonWidthCode'
import { Card } from 'src/components/ui/card'

const DropdownWidth = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dropdown Width</h4>
            <DropdwonWidthCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DropdownWidth
