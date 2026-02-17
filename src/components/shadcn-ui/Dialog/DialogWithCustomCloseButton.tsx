'use client'

import DialogWithCustomClose from './code/DialogWithCustomCloseCode'
import { Card } from 'src/components/ui/card'

const DialogWithCustomCloseButton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dialog With Custom Close</h4>
            <DialogWithCustomClose />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DialogWithCustomCloseButton
