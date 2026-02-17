'use client'

import Formradio from './code/FormRadioCode'
import { Card } from 'src/components/ui/card'

const FormRadio = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Form Radio Group</h4>
          <Formradio />
        </div>
      </div>
    </Card>
  )
}

export default FormRadio
