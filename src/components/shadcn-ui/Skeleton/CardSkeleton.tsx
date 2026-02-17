'use client'

import Cardskeleton from './code/CardSkeletonCode'
import { Card } from 'src/components/ui/card'

const CardSkeleton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Card Skeleton</h4>
            <Cardskeleton />
          </div>
        </div>
      </Card>
    </>
  )
}

export default CardSkeleton
