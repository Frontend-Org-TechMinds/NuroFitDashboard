import FieldsetCode from './Codes/FieldsetCode'
import { Card } from 'src/components/ui/card'

const MainFieldset = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Fieldset Form</h4>
          <FieldsetCode />
        </div>
      </div>
    </Card>
  )
}

export default MainFieldset
