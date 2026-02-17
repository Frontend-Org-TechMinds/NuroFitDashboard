'use client'
import { Card } from 'src/components/ui/card'
import Checkboxlabel from './code/CheckboxLabelCode'

const CheckboxWithLable = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Label</h4>
          <Checkboxlabel />
        </div>
      </div>
    </Card>
  )
}

export default CheckboxWithLable
