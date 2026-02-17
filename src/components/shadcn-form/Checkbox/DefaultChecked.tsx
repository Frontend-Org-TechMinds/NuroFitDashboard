'use client'
import DefaultCheck from './code/DefaultCheckCode'
import { Card } from 'src/components/ui/card'

const DefaultChecked = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Default Checked</h4>
          <DefaultCheck />
        </div>
      </div>
    </Card>
  )
}

export default DefaultChecked
