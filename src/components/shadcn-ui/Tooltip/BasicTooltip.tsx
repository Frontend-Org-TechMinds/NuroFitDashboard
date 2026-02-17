'use client'

import Basictooltip from './code/BasicTooltipCode'
import { Card } from 'src/components/ui/card'

const BasicTooltip = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Tooltip</h4>
            <Basictooltip />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicTooltip
