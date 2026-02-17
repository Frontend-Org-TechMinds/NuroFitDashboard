'use client'

import RenderDiclosureCode from "./Code/RenderDiclosureCode"
import { Card } from 'src/components/ui/card'

const RenderingDisclosure = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Rendering As Different Elements</h4>
            <RenderDiclosureCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default RenderingDisclosure
