'use client'

import BreadcrumbWithellipsis from './code/BreadcrumbWithEllipsisCode'
import { Card } from 'src/components/ui/card'

const BreadcrumbWithEllipsis = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Breadcrumb Ellipsis</h4>
            <BreadcrumbWithellipsis />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BreadcrumbWithEllipsis
