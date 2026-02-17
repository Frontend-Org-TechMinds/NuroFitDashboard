import MainRadiogroupCode from './Codes/MainRadioGroupCode'
import { Card } from 'src/components/ui/card'

const MainRadioGroup = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Simple Radio Group</h4>
          <MainRadiogroupCode />
        </div>
      </div>
    </Card>
  )
}

export default MainRadioGroup
