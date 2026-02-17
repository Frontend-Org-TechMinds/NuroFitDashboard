'use client'

import BreadcrumbWithseparatorCode from './code/BreadcrumbWithSeparatorCode'
import { Card } from 'src/components/ui/card'

const BreadcrumbWithSeparator = () => {
  return (
    <>

      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Breadcrumb Ellipsis</h4>
            <BreadcrumbWithseparatorCode />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BreadcrumbWithSeparator
