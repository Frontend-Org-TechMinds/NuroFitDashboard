import SquareOutlinebtnCode from './Codes/SquareOutlineBtnCode'
import { Card } from 'src/components/ui/card'

const SquareOutlineBtn = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Square Outlined Buttons</h4>
          <SquareOutlinebtnCode />
        </div>
      </div>
    </Card>
  )
}

export default SquareOutlineBtn
