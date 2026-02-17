'use client'

import RenderPopoverCode from "./Code/RenderPopoverCode"
import { Card } from 'src/components/ui/card'

const RenderAsElement = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Rendering Different Elements</h4>
            <RenderPopoverCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default RenderAsElement
