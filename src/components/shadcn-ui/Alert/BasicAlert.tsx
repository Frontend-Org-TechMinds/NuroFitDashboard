'use client'

import { Card } from 'src/components/ui/card'
import Basicalert from './code/BasicAlertCode'

const BasicAlert = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Alert</h4>
            <Basicalert />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicAlert
