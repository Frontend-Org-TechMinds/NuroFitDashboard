'use client'

import Basiccommand from './code/BasicCommandCode'
import { Card } from 'src/components/ui/card'

const BasicCommand = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Command</h4>
          <Basiccommand />
        </div>
      </div>
    </Card>
  )
}

export default BasicCommand
