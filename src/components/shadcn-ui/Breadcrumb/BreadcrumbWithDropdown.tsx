'use client'

import BreadcrumbwithDropdown from './code/BreadcrumbWithDropdownCode'
import { Card } from 'src/components/ui/card'

const BreadcrumbWithDropdown = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Breadcrumb With Dropdown</h4>
            <BreadcrumbwithDropdown />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BreadcrumbWithDropdown
