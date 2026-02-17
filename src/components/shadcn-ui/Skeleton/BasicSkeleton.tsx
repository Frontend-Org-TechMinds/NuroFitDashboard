'use client'

import Basicskeleton from './code/BasicSkeletonCode'
import { Card } from 'src/components/ui/card'

const BasicSkeleton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Skeleton</h4>
            <Basicskeleton />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicSkeleton
