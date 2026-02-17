'use client'

import { Card } from 'src/components/ui/card'
import Rangedatepicker from './code/DateRangePickerCode'

const DateRangePicker = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Date Range Picker</h4>
            <Rangedatepicker />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DateRangePicker
