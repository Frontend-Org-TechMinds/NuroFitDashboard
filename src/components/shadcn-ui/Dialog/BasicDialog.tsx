'use client'

import Basicdialog from './code/BasicDialogCode'
import { Card } from 'src/components/ui/card'

const BasicDialog = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Dialog</h4>
            <Basicdialog />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicDialog
