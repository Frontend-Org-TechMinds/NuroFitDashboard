'use client'

import ListingTabChangeCode from './Code/ListingTabChangeCode'
import { Card } from 'src/components/ui/card'

const ListingForChangeTab = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Listening For Changes Tab</h4>
            <ListingTabChangeCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ListingForChangeTab
