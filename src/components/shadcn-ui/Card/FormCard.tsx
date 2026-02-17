'use client'

import FormCardInfo from './code/FormCardCode'
import { Card } from 'src/components/ui/card'

const FormCard = () => {
  return (
    <>

      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <FormCardInfo />
          </div>
        </div>
      </Card>
    </>
  )
}

export default FormCard
