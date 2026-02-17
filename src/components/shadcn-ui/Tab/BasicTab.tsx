'use client'

import Basictab from './code/BasicTabCode'
import { Card } from 'src/components/ui/card'

const BasicTab = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Tab With Form</h4>
            <Basictab />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicTab
