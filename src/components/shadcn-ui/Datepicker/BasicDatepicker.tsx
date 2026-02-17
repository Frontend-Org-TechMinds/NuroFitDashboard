'use client'

import Basicdatepicker from './code/BasicDatepickerCode'
import { Card } from 'src/components/ui/card'

const BasicDatepicker = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Datepicker</h4>
            <Basicdatepicker />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicDatepicker
