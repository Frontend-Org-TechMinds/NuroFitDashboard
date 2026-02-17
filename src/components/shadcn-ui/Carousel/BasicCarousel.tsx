'use client'

import Basiccarousel from './code/BasicCarouselCode'
import { Card } from 'src/components/ui/card'

const BasicCarousel = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <Basiccarousel />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicCarousel
