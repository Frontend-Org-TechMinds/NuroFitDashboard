'use client'

import WithBackdropCode from './Code/WithBackdropCode'
import { Card } from 'src/components/ui/card'

const DialogWithBackdrop = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dialog With Backdrop</h4>
            <WithBackdropCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DialogWithBackdrop
