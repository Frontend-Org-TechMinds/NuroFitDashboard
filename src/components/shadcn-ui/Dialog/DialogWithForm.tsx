'use client'

import { Card } from 'src/components/ui/card'
import DialogwithForm from './code/DialogWithFormCode'

const DialogWithForm = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Dialog With Custom Close</h4>
            <DialogwithForm />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DialogWithForm
