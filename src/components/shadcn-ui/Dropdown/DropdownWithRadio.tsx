'use client'

import DropdownwithRadio from './code/DropdownWithRadioCode'
import { Card } from 'src/components/ui/card'

const DropdownWithRadio = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dropdown With Radio</h4>
            <DropdownwithRadio />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DropdownWithRadio
