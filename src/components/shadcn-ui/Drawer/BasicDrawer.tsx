'use client'

import { Card } from 'src/components/ui/card'
import Basicdrawer from './code/BasicDrawerCode'

const BasicDrawer = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Drawer</h4>
            <Basicdrawer />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicDrawer
