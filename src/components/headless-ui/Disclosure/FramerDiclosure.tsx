import FramerMotionCode from './Code/FramerMotionCode'
import { Card } from 'src/components/ui/card'

const FramerDiclosure = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Disclosure With Framer Motion</h4>
            <FramerMotionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default FramerDiclosure
