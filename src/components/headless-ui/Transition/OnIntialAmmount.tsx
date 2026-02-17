import IntialTransitionCode from "./Codes/IntialTransitionCode"
import { Card } from 'src/components/ui/card'

const OnIntialAmmount = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Transitioning On Initial Mount</h4>
            <IntialTransitionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default OnIntialAmmount
