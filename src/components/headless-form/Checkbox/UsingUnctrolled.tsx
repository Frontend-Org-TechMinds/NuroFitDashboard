import { Card } from 'src/components/ui/card'
import UsingUnControlledCode from './Codes/UsingUncontrolledCode'

const UsingUncontrolled = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Using as Uncontrolled</h4>
          <UsingUnControlledCode />
        </div>
      </div>
    </Card>
  )
}

export default UsingUncontrolled
