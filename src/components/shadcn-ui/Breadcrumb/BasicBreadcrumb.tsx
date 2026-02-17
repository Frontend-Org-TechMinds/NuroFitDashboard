'use client'

import { Card } from 'src/components/ui/card'
import Basicbreadcrumb from './code/BasicBreadcrumbCode'

const BasicBreadcrumb = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Breadcrumb</h4>
            <Basicbreadcrumb />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicBreadcrumb
