import BasicComboCode from './Codes/BasicComboCode'
import { Card } from 'src/components/ui/card'

const BasicCombobox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic</h4>
          <BasicComboCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicCombobox
