'use client'
import IconBadge from './code/IconBadgeCode'
import { Card } from 'src/components/ui/card'

const Iconbadge = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Icon Badge</h4>
            <IconBadge />
          </div>
        </div>
      </Card>
    </>
  )
}

export default Iconbadge
