'use client'
import { Card } from 'src/components/ui/card'
import CheckboxWithTextCode from './code/CheckboxWithTextCode'

const CheckboxWithText = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Text</h4>
          <CheckboxWithTextCode />
        </div>
      </div>
    </Card>
  )
}

export default CheckboxWithText
