import DisableListboxCode from './Codes/DisableListboxCode'
import { Card } from 'src/components/ui/card'

const DisableListAll = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disable Listbox</h4>
          <DisableListboxCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableListAll
