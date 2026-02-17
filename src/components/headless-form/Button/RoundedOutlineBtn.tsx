

import RoundedOutlinedBtnCode from './Codes/RoundedOutlinedBtnCode'
import { Card } from 'src/components/ui/card'

const RoundedOutlineBtn = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Rounded Outlined Buttons</h4>
          <RoundedOutlinedBtnCode />
        </div>
      </div>
    </Card>
  )
}

export default RoundedOutlineBtn
