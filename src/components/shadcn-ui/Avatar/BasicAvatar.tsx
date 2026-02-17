'use client'

import { Card } from 'src/components/ui/card'
import Basicavatar from './code/BasicAvatarCode'

const BasicAvatar = () => {
  return (
    <>

      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Avatar</h4>
            <Basicavatar />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicAvatar
