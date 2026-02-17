import TransitionCode from "./Code/TransitionCode"
import { Card } from 'src/components/ui/card'

const TransitionDisclosure = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Transitions Disclosure</h4>
            <TransitionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default TransitionDisclosure
