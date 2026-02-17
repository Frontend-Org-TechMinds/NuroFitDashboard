'use client'

import Basicdropdown from './code/BasicDropdownCode'
import { Card } from 'src/components/ui/card'

const BasicDropdown = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Dropdown</h4>
            <Basicdropdown />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicDropdown
