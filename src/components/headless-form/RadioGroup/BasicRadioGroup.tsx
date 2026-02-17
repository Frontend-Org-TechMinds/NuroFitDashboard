import BasicRadiogroupCode from './Codes/BasicRadioGroupCode'
import { Card } from 'src/components/ui/card'

const BasicRadioGroup = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Styling Radio Group</h4>
          <BasicRadiogroupCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicRadioGroup
