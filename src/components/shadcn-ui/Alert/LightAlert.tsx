'use client'

import Lightalert from './code/LightAlertCode'
import { Card } from 'src/components/ui/card'

const LightAlert = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Light Alert</h4>
            <Lightalert />
          </div>
        </div>
      </Card>
    </>
  )
}

export default LightAlert
