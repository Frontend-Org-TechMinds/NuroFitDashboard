'use client'


import { Card } from 'src/components/ui/card'
import BadgeWithIcon from './code/BadgeWithIconCode'

const BadgeWithIconText = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Badge With Icon Text</h4>
            <BadgeWithIcon />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BadgeWithIconText
