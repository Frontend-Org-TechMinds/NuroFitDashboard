import CombopositionCode from './Codes/ComboPositionCode'
import { Card } from 'src/components/ui/card'

const ComboPosition = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Dropdown Position</h4>
          <CombopositionCode />
        </div>
      </div>
    </Card>
  )
}

export default ComboPosition
