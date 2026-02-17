import DisableComboOptCode from './Codes/DisableComboOptCode'
import { Card } from 'src/components/ui/card'

const DisableComboOption = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabled Combo Option</h4>
          <DisableComboOptCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableComboOption
