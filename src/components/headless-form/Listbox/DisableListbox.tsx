import DisableListboxOptionCode from './Codes/DisableListboxOptionCode'
import { Card } from 'src/components/ui/card'

const DisableListBox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Listbox Option</h4>
          <DisableListboxOptionCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableListBox
