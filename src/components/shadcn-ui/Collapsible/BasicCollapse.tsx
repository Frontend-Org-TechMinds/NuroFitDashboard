'use client'

import Basiccollapse from './code/BasicCollapseCode'
import { Card } from 'src/components/ui/card'

const BasicCollapse = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <Basiccollapse />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicCollapse
