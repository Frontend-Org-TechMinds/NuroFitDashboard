import CoordinationCode from "./Codes/CoordinationCode"
import { Card } from 'src/components/ui/card'

const CoordinationTransition = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Coordinating Transition</h4>
            <CoordinationCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default CoordinationTransition
