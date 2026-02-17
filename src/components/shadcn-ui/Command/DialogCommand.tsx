'use client'

import { Card } from 'src/components/ui/card'
import Dialogcommand from './code/DialogCommandCode'

const DialogCommand = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Command</h4>
            <Dialogcommand />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DialogCommand
